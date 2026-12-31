// Who runs Control Nest. The law in India wants these facts on the first page:
// rule 26 of the Companies (Incorporation) Rules, 2014, and section 12(3) of the
// Companies Act, 2013. The words in brackets have to stand below the name.
export const company = {
  legalName: "NMT Solutions (OPC) Private Limited",
  kind: "(One Person Company)",
  address:
    "Flat No 101, Ruchera Apt, Ambedkar Road, Kalyan, Thane, Maharashtra 421301, India",
  cin: "U47912MH2025OPC438916",
  phone: "+91 86918 61145",
  email: "wafa.khan@nmtsolutions.in",
  contact: "Wafa Khan, Director",
} as const;
export const repositoryUrl =
  "https://github.com/Tauqeer-Ahmed-99/Control-Nest-v2";
export const installerCommand =
  "curl -fsSL https://raw.githubusercontent.com/Tauqeer-Ahmed-99/Control-Nest-v2/main/controller/scripts/install.sh | bash";
export const controllerBootstrapCommand =
  "cd ~/Control-Nest-v2/controller\nbash scripts/bootstrap.sh";
export const androidDownloadUrl =
  `${repositoryUrl}/releases/download/v1.0.0/control-nest-1.0.0-android.apk`;
