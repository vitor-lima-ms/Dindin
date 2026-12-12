export default class AccessingUndefinedPropertyError extends Error {
  constructor() {
    super();
    this.name = 'AccessingUndefinedPropertyError';
    this.message =
      'Tentativa de acessar uma propriedade não definida pelo método estático utilizado';
  }
}
