const { cert, getApps, initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getDatabase } = require("firebase-admin/database");

const FIREBASE_PROJECT_ID = "animal-feeding-cc359";

function getAdminServices() {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
  const databaseURL = process.env.FIREBASE_DATABASE_URL;
  const mainAdminEmail = process.env.FIREBASE_ADMIN_EMAIL?.trim().toLowerCase();
  if (!serviceAccountJson || !databaseURL || !mainAdminEmail) {
    throw new Error("Firebase Admin service account, database URL, and admin email are required");
  }

  const serviceAccount = JSON.parse(serviceAccountJson);
  if (serviceAccount.project_id !== FIREBASE_PROJECT_ID ||
      !databaseURL.startsWith(`https://${FIREBASE_PROJECT_ID}-default-rtdb.`)) {
    throw new Error("Firebase Admin credentials do not match the app database");
  }
  const app = getApps()[0] || initializeApp({
    credential: cert(serviceAccount),
    databaseURL
  });
  return { auth: getAuth(app), database: getDatabase(app) };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  }
  const projectId = body?.projectId;
  if (typeof projectId !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(projectId) || projectId === "main") {
    return res.status(400).json({ error: "Invalid project id" });
  }

  const authorization = req.headers?.authorization || "";
  const tokenMatch = /^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/.exec(authorization);
  if (!tokenMatch) return res.status(401).json({ error: "Sign in to delete this project" });

  try {
    const { auth, database } = getAdminServices();
    const decoded = await auth.verifyIdToken(tokenMatch[1], true);
    const mainAdminEmail = process.env.FIREBASE_ADMIN_EMAIL.trim().toLowerCase();
    if (!decoded.email || decoded.email.toLowerCase() === mainAdminEmail) {
      return res.status(403).json({ error: "Only a project sub-admin can delete this project" });
    }

    const membershipRef = database.ref(`projectMembers/${decoded.uid}`);
    const [membershipSnapshot, projectSnapshot] = await Promise.all([
      membershipRef.get(),
      database.ref(`projects/${projectId}`).get()
    ]);
    const memberships = membershipSnapshot.val();
    if (!memberships || memberships[projectId] !== true) {
      return res.status(403).json({ error: "You are not the sub-admin for this project" });
    }
    if (Object.keys(memberships).length !== 1) {
      return res.status(409).json({ error: "This account manages multiple projects; ask the main admin for help" });
    }
    if (!projectSnapshot.exists()) {
      return res.status(404).json({ error: "Project not found" });
    }

    await database.ref().update({
      [`projects/${projectId}`]: null,
      [`projectMembers/${decoded.uid}`]: null
    });

    try {
      await auth.deleteUser(decoded.uid);
    } catch (error) {
      try {
        await database.ref().update({
          [`projects/${projectId}`]: projectSnapshot.val(),
          [`projectMembers/${decoded.uid}`]: memberships
        });
      } catch (restoreError) {
        console.error("Could not restore project data after sub-admin deletion failed:", restoreError);
      }
      throw error;
    }

    return res.status(200).json({ deleted: true });
  } catch (error) {
    if (error.code === "auth/id-token-expired" || error.code === "auth/argument-error" ||
        error.code === "auth/invalid-id-token" ||
        error.code === "auth/id-token-revoked" || error.code === "auth/user-disabled") {
      return res.status(401).json({ error: "Please sign in again to delete this project" });
    }
    console.error("Could not delete the sub-admin project:", error);
    return res.status(500).json({ error: "Project deletion failed. Check the Firebase Admin setup." });
  }
};
