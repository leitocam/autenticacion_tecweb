import { getUser } from "../utils/auth";

export default function Configuracion() {
  const user = getUser();

  return (
    <div>
      <h1>Configuración</h1>
      <div>
        <p><strong>Usuario configurado:</strong> {user?.usuario}</p>
        <p>Aquí puedes modificar tus preferencias de configuración.</p>
        <hr />
        <h2>Opciones disponibles:</h2>
        <ul>
          <li>Cambiar contraseña</li>
          <li>Modificar perfil</li>
          <li>Notificaciones</li>
          <li>Privacidad</li>
        </ul>
      </div>
    </div>
  );
}
