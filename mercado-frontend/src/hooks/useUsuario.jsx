// src/hooks/useUsuario.js
import { useContext } from "react";
import AuthContext from "../context/AuthProvider";

export default function useUsuario() {
  return useContext(AuthContext); // debe devolver { usuario, setUsuario }
}
