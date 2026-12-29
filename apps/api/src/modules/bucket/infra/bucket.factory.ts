import { ConfigService } from '@nestjs/config';
import { S3Disk, type StorageModuleOptions } from '@nestjs/storage';

export default (configService: ConfigService): StorageModuleOptions => {
  return {
    default: 'private',
    disks: {
      private: new S3Disk({
        bucket: configService.get('BUCKET_NAME')!, // Podemos utilizar '!' nesta variável pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, e ela está entre estas
        credentials: {
          accessKeyId: configService.get('BUCKET_ACCESS_KEY_ID')!, // Podemos utilizar '!' nesta variável pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, e ela está entre estas
          secretAccessKey: configService.get('BUCKET_SECRET_ACCESS_KEY')!, // Podemos utilizar '!' nesta variável pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, e ela está entre estas
        },
        endpoint: configService.get('BUCKET_ENDPOINT'),
        region: configService.get('BUCKET_REGION'),
        timeout: '5s',
      }),
    },
  };
};
