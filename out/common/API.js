"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAwsProfileList = GetAwsProfileList;
exports.GetAwsProfiles = GetAwsProfiles;
async function GetAwsProfileList() {
    let result = [];
    try {
        let profileData = await GetAwsProfiles();
        result = Object.keys(profileData);
        return result;
    }
    catch (error) {
        return result;
    }
}
const shared_ini_file_loader_1 = require("@aws-sdk/shared-ini-file-loader");
async function GetAwsProfiles() {
    try {
        // Re-read from disk each time: credentials are often rewritten while VS Code is running.
        const config = await (0, shared_ini_file_loader_1.loadSharedConfigFiles)({ ignoreCache: true });
        // Profiles can live in either file; the credentials file wins on conflicts.
        return { ...config.configFile, ...config.credentialsFile };
    }
    catch (err) {
        console.error("Error loading AWS profiles:", err);
        throw err;
    }
}
//# sourceMappingURL=API.js.map