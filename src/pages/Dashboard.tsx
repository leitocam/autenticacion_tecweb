import { getUser } from "../utils/auth";

export default function Dashboard() {
  const user = getUser();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Página protegida</p>
      <hr />
      <div>
        <h2>Bienvenido, {user?.usuario}!</h2>
        <p><strong>Ciudad:</strong> {user?.ciudad}</p>
        <p><strong>Rol:</strong> {user?.rol}</p>
      </div>
    </div>
  );
}