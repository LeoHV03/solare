
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { supabase } from "../lib/supabase";

type Profile = {
  id: string;
  username: string | null;
  riot_id: string | null;
  avatar_url: string | null;
  xp: number;
  pais: string | null;
  rango: string | null;
  nombre_usuario_actualizado_en: string | null;
  riot_id_actualizado_en: string | null;
};

const rangos = [
  "Sin rango",
  "Hierro",
  "Bronce",
  "Plata",
  "Oro",
  "Platino",
  "Diamante",
  "Ascendente",
  "Inmortal",
  "Radiante",
];

function puedeCambiar(fecha: string | null) {
  if (!fecha) return true;

  return (
    Date.now() - new Date(fecha).getTime() >=
    14 * 24 * 60 * 60 * 1000
  );
}

function proximoCambio(fecha: string | null) {
  if (!fecha) return "Disponible";

  const siguiente =
    new Date(fecha).getTime() + 14 * 24 * 60 * 60 * 1000;

  const dias = Math.ceil(
    (siguiente - Date.now()) / (24 * 60 * 60 * 1000)
  );

  return dias <= 0 ? "Disponible" : `Disponible en ${dias} días`;
}

export default function Cuenta() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [username, setUsername] = useState("");
  const [country, setCountry] = useState("");
  const [riotId, setRiotId] = useState("");
  const [rank, setRank] = useState("Sin rango");
  const [avatar, setAvatar] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setMessage("No se pudo identificar tu usuario.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error || !data) {
        console.error("ERROR AL CARGAR PERFIL:", error);
        setMessage(error?.message || "No se pudo cargar tu perfil.");
        setLoading(false);
        return;
      }

      const p = data as Profile;

      setProfile(p);
      setUsername(p.username ?? "");
      setCountry(p.pais ?? "");
      setRiotId(p.riot_id ?? "");
      setRank(p.rango ?? "Sin rango");
      setAvatar(p.avatar_url ?? "");

      setLoading(false);
    }

    loadProfile();
  }, []);

  async function uploadAvatar(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file || !profile) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Solo se permiten imágenes PNG, JPG o WEBP.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("La imagen no puede superar los 2 MB.");
      return;
    }

    setUploading(true);
    setMessage("");

    const extension =
      file.type === "image/jpeg"
        ? "jpg"
        : file.type.split("/")[1];

    const filePath = `${profile.id}/${Date.now()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, {
        upsert: true,
        contentType: file.type,
      });

    if (uploadError) {
      console.error("ERROR AL SUBIR AVATAR:", uploadError);
      setMessage(uploadError.message);
      setUploading(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    const newAvatarUrl = publicUrlData.publicUrl;

    const { error: updateError } = await supabase
      .from("profiles")
      .update({ avatar_url: newAvatarUrl })
      .eq("id", profile.id);

    if (updateError) {
      console.error("ERROR AL ACTUALIZAR AVATAR:", updateError);
      setMessage(updateError.message);
      setUploading(false);
      return;
    }

    setAvatar(newAvatarUrl);
    setProfile({
      ...profile,
      avatar_url: newAvatarUrl,
    });

    setMessage("Foto de perfil actualizada correctamente.");
    setUploading(false);
  }

  async function saveProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!profile) return;

    const cleanUsername = username.trim();
    const cleanRiotId = riotId.trim();

    if (!cleanUsername || !cleanRiotId || !country.trim()) {
      setMessage("Completa tu nombre, país y Riot ID.");
      return;
    }

    const usernameChanged =
      cleanUsername !== (profile.username ?? "");

    const riotChanged =
      cleanRiotId !== (profile.riot_id ?? "");

    if (
      usernameChanged &&
      !puedeCambiar(profile.nombre_usuario_actualizado_en)
    ) {
      setMessage("Todavía no puedes cambiar tu nombre de usuario.");
      return;
    }

    if (
      riotChanged &&
      !puedeCambiar(profile.riot_id_actualizado_en)
    ) {
      setMessage("Todavía no puedes cambiar tu Riot ID.");
      return;
    }

    setSaving(true);

    const updates = {
      username: cleanUsername,
      pais: country.trim(),
      riot_id: cleanRiotId,
      rango: rank,

      ...(usernameChanged
        ? {
            nombre_usuario_actualizado_en:
              new Date().toISOString(),
          }
        : {}),

      ...(riotChanged
        ? {
            riot_id_actualizado_en:
              new Date().toISOString(),
          }
        : {}),
    };

    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", profile.id)
      .select()
      .single();

    setSaving(false);

    if (error || !data) {
      console.error("ERROR AL GUARDAR PERFIL:", error);
      setMessage(error?.message || "No se pudieron guardar los cambios.");
      return;
    }

    setProfile(data as Profile);
    setMessage("Perfil actualizado correctamente.");
  }

  if (loading) {
    return (
      <p className="text-sm text-gray-500">
        Cargando perfil...
      </p>
    );
  }

  if (!profile) {
    return (
      <p className="text-sm text-red-400">
        {message || "No se encontró tu perfil."}
      </p>
    );
  }

  const usernameAvailable = puedeCambiar(
    profile.nombre_usuario_actualizado_en
  );

  const riotAvailable = puedeCambiar(
    profile.riot_id_actualizado_en
  );

  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex items-center gap-5 rounded-2xl border border-white/[0.09] bg-white/[0.018] p-6">
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            title="Cambiar foto de perfil"
            className="group relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[#C5A46D]/40 bg-white/[0.04] text-2xl text-[#D6B779] transition hover:border-[#D6B779] disabled:opacity-60"
          >
            {avatar ? (
              <img
                src={avatar}
                alt="Foto de perfil"
                className="h-full w-full object-cover"
              />
            ) : (
              username.charAt(0).toUpperCase()
            )}

            <span className="absolute inset-0 flex items-center justify-center bg-black/65 text-[10px] text-white opacity-0 transition group-hover:opacity-100">
              {uploading ? "Subiendo..." : "CAMBIAR"}
            </span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={uploadAvatar}
            className="hidden"
          />
        </div>

        <div className="min-w-0">
          <h2 className="text-xl font-light text-gray-200">
            {username || "Jugador SOLARE"}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {riotId || "Riot ID sin configurar"}
          </p>

          <p className="mt-2 text-xs text-[#D6B779]">
            {profile.xp ?? 0} XP
          </p>

          <p className="mt-1 text-xs text-gray-600">
            Pulsa tu foto para cambiarla
          </p>
        </div>
      </div>

      <form
        onSubmit={saveProfile}
        className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-7"
      >
        <div className="mb-8">
          <h2 className="text-lg font-light text-gray-200">
            Información del jugador
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Personaliza tu identidad competitiva en SOLARE.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="text-xs text-gray-400">
              Nombre de usuario
            </label>

            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={!usernameAvailable}
              maxLength={24}
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-gray-200 outline-none focus:border-[#C5A46D] disabled:opacity-50"
            />

            <p className="mt-2 text-xs text-gray-600">
              {proximoCambio(profile.nombre_usuario_actualizado_en)}
            </p>
          </div>

          <div>
            <label className="text-xs text-gray-400">
              País
            </label>

            <input
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Ej. Perú"
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-gray-200 outline-none focus:border-[#C5A46D]"
            />
          </div>

          <div>
            <label className="text-xs text-gray-400">
              Riot ID
            </label>

            <input
              value={riotId}
              onChange={(e) => setRiotId(e.target.value)}
              disabled={!riotAvailable}
              placeholder="Usuario#TAG"
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-gray-200 outline-none focus:border-[#C5A46D] disabled:opacity-50"
            />

            <p className="mt-2 text-xs text-gray-600">
              {proximoCambio(profile.riot_id_actualizado_en)}
            </p>
          </div>

          <div>
            <label className="text-xs text-gray-400">
              Rango de VALORANT
            </label>

            <select
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-gray-200 outline-none focus:border-[#C5A46D]"
            >
              {rangos.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {message && (
          <p
            className={`mt-6 text-sm ${
              message.includes("correctamente")
                ? "text-[#D6B779]"
                : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <div className="mt-8 flex justify-end">
          <button
            type="submit"
            disabled={saving || uploading}
            className="rounded-lg bg-[#C5A46D] px-7 py-3 text-sm font-semibold text-black transition hover:bg-[#D8BD83] disabled:opacity-50"
          >
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </div>
  );
}
