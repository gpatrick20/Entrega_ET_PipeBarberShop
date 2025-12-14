export function validarCorreo(correo) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(correo);
}

export function validarDominioCorreo(correo) {
  return (
    correo.endsWith("@pipebarber.com") ||
    correo.endsWith("@duoc.cl") ||
    correo.endsWith("@profesor.duoc.cl") ||
    correo.endsWith("@gmail.com")
  );
}

export function esAdminCorreo(correo) {
  return correo.endsWith("@pipebarber.com");
}

export function validarTelefono(telefono) {
  const conCodigo = /^\+569[0-9]{8}$/.test(telefono);
  const sinCodigo = /^9[0-9]{8}$/.test(telefono);
  return conCodigo || sinCodigo;
}

export function validarPassword(pass, repass) {
  return pass === repass;
}

export function validarPasswordSegura(pass) {
  const tieneMinimo8 = pass.length >= 8;
  const tieneMayuscula = /[A-Z]/.test(pass);
  const tieneMinuscula = /[a-z]/.test(pass);
  const tieneNumero = /[0-9]/.test(pass);
  return tieneMinimo8 && tieneMayuscula && tieneMinuscula && tieneNumero;
}

export function obtenerErroresPassword(pass) {
  const errores = [];
  if (pass.length < 8) errores.push("Mínimo 8 caracteres");
  if (!/[A-Z]/.test(pass)) errores.push("Al menos 1 mayúscula");
  if (!/[a-z]/.test(pass)) errores.push("Al menos 1 minúscula");
  if (!/[0-9]/.test(pass)) errores.push("Al menos 1 número");
  return errores;
}

