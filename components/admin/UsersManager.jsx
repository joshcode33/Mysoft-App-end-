"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAdmin, useToast } from "./AdminContext";
import { ConfirmDialog, ErrorBoundary, Loading, PageHeader, ROLE_LABELS, formatDate, getErrorMessage } from "./shared";

function UsersTable() {
  const { user: me } = useAdmin();
  const toast = useToast();
  const users = useQuery(api.users.list);
  const setRole = useMutation(api.users.setRole);
  const setActive = useMutation(api.users.setActive);
  const [pending, setPending] = useState(null); // { userId, role | active, label }

  if (users === undefined) return <Loading />;

  async function apply() {
    if (!pending) return;
    const p = { ...pending };
    setPending(null);
    try {
      if ("role" in p) await setRole({ userId: p.userId, role: p.role });
      else await setActive({ userId: p.userId, active: p.active });
      toast("Modification enregistrée.");
    } catch (error) {
      toast(getErrorMessage(error), "error");
    }
  }

  return (
    <>
      <PageHeader
        title="Utilisateurs autorisés"
        description="Un nouveau compte connecté n'a aucun droit tant qu'un administrateur ne lui attribue pas de rôle."
      />
      <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Rôle</th>
              <th>Actif</th>
              <th>Inscrit le</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const isSelf = u._id === me._id;
              const locked = isSelf;
              return (
                <tr key={u._id}>
                  <td>
                    <div className="font-semibold">{u.name ?? "—"}</div>
                    <div className="text-sm text-base-content/60">{u.email ?? "—"}</div>
                    {isSelf && <span className="badge badge-ghost mt-1">Vous</span>}
                  </td>
                  <td>
                    <select
                      aria-label={`Rôle de ${u.name ?? u.email ?? "l'utilisateur"}`}
                      className="select select-bordered select-sm"
                      value={u.role ?? ""}
                      disabled={locked}
                      onChange={(e) =>
                        setPending({
                          userId: u._id,
                          role: e.target.value || null,
                          label: `Changer le rôle de ${u.email ?? u.name ?? "cet utilisateur"} en « ${ROLE_LABELS[e.target.value] ?? "Aucun"} » ?`,
                        })
                      }
                    >
                      <option value="">Aucun (en attente)</option>
                      {Object.entries(ROLE_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      className="toggle toggle-success"
                      aria-label={`Compte actif : ${u.name ?? u.email ?? ""}`}
                      checked={u.active}
                      disabled={locked}
                      onChange={(e) =>
                        setPending({
                          userId: u._id,
                          active: e.target.checked,
                          label: `${e.target.checked ? "Réactiver" : "Désactiver"} le compte de ${u.email ?? u.name ?? "cet utilisateur"} ?`,
                        })
                      }
                    />
                  </td>
                  <td className="text-sm">{formatDate(u.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ConfirmDialog
        open={pending !== null}
        title="Confirmer la modification"
        message={pending?.label ?? ""}
        danger={false}
        onCancel={() => setPending(null)}
        onConfirm={apply}
      />
    </>
  );
}

export default function UsersManager() {
  return (
    <ErrorBoundary>
      <UsersTable />
    </ErrorBoundary>
  );
}
