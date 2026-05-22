import { getUser } from "../utils/auth";

export default function Perfil() {
  const user = getUser();

  return (
    <div>
      <h1>Perfil de Usuario</h1>
      <div>
        <p><strong>ID:</strong> {user?.id}</p>
        <p><strong>Usuario:</strong> {user?.usuario}</p>
        <p><strong>Rol:</strong> {user?.rol}</p>
        <p><strong>Ciudad:</strong> {user?.ciudad}</p>
      </div>
    </div>
  );
}
