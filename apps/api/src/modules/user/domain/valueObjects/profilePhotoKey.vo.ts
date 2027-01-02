export default class ProfilePhotoKey {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(profilePhotoKey: string) {
    this.value = profilePhotoKey;
  }
}
