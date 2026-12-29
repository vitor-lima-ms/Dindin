import AccessingUndefinedPropertyError from '@/domain/shared/errors/accessingUndefineProperty.error';
import InvalidProfilePhotoError from '../errors/invalidProfilePhoto.error';

export default class ProfilePhoto {
  private readonly file!: File;
  public getFile(): File {
    if (!this.file) throw new AccessingUndefinedPropertyError();

    return this.file;
  }

  private readonly url!: string | null;
  public getUrl(): string | null {
    if (this.url === undefined) throw new AccessingUndefinedPropertyError();

    return this.url;
  }

  constructor(profilePhoto: File | string | null) {
    if (profilePhoto === null) {
      this.url = profilePhoto;
    } else if (typeof profilePhoto !== 'string') {
      if (!this.isValidFileSize(profilePhoto))
        throw new InvalidProfilePhotoError(
          'Tamanho da foto de perfil inválido! Máximo = 3 Mb',
        );

      this.file = profilePhoto;
    } else {
      this.url = profilePhoto;
    }
  }

  public async toBase64(): Promise<string> {
    if (!this.file) throw new AccessingUndefinedPropertyError();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const result = String(reader.result ?? '');
        const commaIndex = result.indexOf(',');
        const base64 = commaIndex >= 0 ? result.slice(commaIndex + 1) : result;
        if (!this.isJpgOrPng(base64))
          reject(
            new InvalidProfilePhotoError(
              'Tipo de arquivo inválido! Tipos aceitos = .jpg ou .png',
            ),
          );

        resolve(base64);
      };

      reader.onerror = () => reject(reader.error);

      reader.readAsDataURL(this.file);
    });
  }

  private isValidFileSize(profilePhoto: File): boolean {
    return profilePhoto.size <= 3_000_000;
  }

  private isJpgOrPng(base64: string): boolean {
    const PNG_SIGNATURE = 'iVBORw0KGgo';
    const JPG_SIGNATURE = '/9j/';

    return base64.startsWith(PNG_SIGNATURE) || base64.startsWith(JPG_SIGNATURE);
  }
}
