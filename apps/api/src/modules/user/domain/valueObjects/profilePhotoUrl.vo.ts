export default class ProfilePhotoUrl {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(profilePhotoUrl: string) {
    this.value = profilePhotoUrl;
  }
}
