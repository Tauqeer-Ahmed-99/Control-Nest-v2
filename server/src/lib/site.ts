// Who runs Control Nest. The law in India wants these facts on the first page:
// rule 26 of the Companies (Incorporation) Rules, 2014. The phone number and the
// email address stand once, below the name of the grievance officer.
export const company = {
  legalName: "NMT Solutions (OPC) Private Limited",
  address: "601/602, Uzair Tower CHS, Nr. J.P. Resort, Kalyan, 421301, India",
  cin: "U47912MH2025OPC438916",
  phone: "+91 86918 61145",
  email: "wafa.khan@nmtsolutions.in",
  officer: { name: "Wafa Khan", role: "Director" },
} as const;
export const repositoryUrl =
  "https://github.com/Tauqeer-Ahmed-99/Control-Nest-v2";
export const installerCommand =
  "curl -fsSL https://raw.githubusercontent.com/Tauqeer-Ahmed-99/Control-Nest-v2/main/controller/scripts/install.sh | bash";
export const controllerBootstrapCommand =
  "cd ~/Control-Nest-v2/controller\nbash scripts/bootstrap.sh";
export const androidDownloadUrl =
  `${repositoryUrl}/releases/download/v1.0.0/control-nest-1.0.0-android.apk`;
