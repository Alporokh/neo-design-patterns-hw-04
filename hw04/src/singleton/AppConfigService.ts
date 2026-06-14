export class AppConfigService {
  private static instance: AppConfigService;

  private constructor(
    public readonly companyName: string,
    public readonly footer: string
  ) {}

  static getInstance(companyName = "Acme Inc.", footer = "Confidential"): AppConfigService {
    if (!AppConfigService.instance) {
      AppConfigService.instance = new AppConfigService(companyName, footer);
    }
    return AppConfigService.instance;
  }
}
