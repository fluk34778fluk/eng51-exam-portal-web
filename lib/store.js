"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

class JsonStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.dir = path.dirname(filePath);
    fs.mkdirSync(this.dir, { recursive: true });
    this._data = this._load();
  }

  _load() {
    if (!fs.existsSync(this.filePath)) {
      return { logins: [], submissions: [] };
    }
    try {
      const parsed = JSON.parse(fs.readFileSync(this.filePath, "utf8"));
      return {
        logins: Array.isArray(parsed?.logins) ? parsed.logins : [],
        submissions: Array.isArray(parsed?.submissions) ? parsed.submissions : [],
      };
    } catch {
      return { logins: [], submissions: [] };
    }
  }

  _save() {
    const tmpPath = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this._data, null, 2), "utf8");
    fs.renameSync(tmpPath, this.filePath);
  }

  recordLogin({ email, studentName = "", ip = "", userAgent = "" }) {
    const entry = {
      id: crypto.randomUUID(),
      email,
      studentName,
      ip,
      userAgent: String(userAgent || "").slice(0, 200),
      loggedInAt: new Date().toISOString(),
    };
    this._data.logins.unshift(entry);
    if (this._data.logins.length > 2000) {
      this._data.logins = this._data.logins.slice(0, 2000);
    }
    this._save();
    return entry;
  }

  recordSubmission(submission) {
    const entry = {
      id: crypto.randomUUID(),
      ...submission,
      submittedAt: submission.submittedAt || new Date().toISOString(),
    };
    this._data.submissions.unshift(entry);
    this._save();
    return entry;
  }

  updateSubmissionNotification(id, notification) {
    const found = this._data.submissions.find((s) => s.id === id);
    if (!found) return null;
    found.notification = notification;
    this._save();
    return found;
  }

  getSubmissionById(id) {
    return this._data.submissions.find((s) => s.id === id) || null;
  }

  listSubmissions({ courseId = "", email = "" } = {}) {
    return this._data.submissions.filter((s) => {
      if (courseId && s.courseId !== courseId) return false;
      if (email && !String(s.email || "").toLowerCase().includes(email.toLowerCase())) {
        return false;
      }
      return true;
    });
  }

  listLogins({ limit = 100 } = {}) {
    return this._data.logins.slice(0, limit);
  }
}

module.exports = { JsonStore };
