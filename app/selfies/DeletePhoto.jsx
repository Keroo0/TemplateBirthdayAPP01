"use client";

export default function DeletePhoto({action, name, label, confirmText}) {
  return <form
    action={action}
    className="delete-photo"
    onSubmit={event => {
      if (!window.confirm(confirmText)) event.preventDefault();
    }}
  >
    <input type="hidden" name="name" value={name}/>
    <button type="submit">{label}</button>
  </form>;
}
