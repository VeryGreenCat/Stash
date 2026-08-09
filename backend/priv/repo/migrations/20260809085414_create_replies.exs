defmodule Backend.Repo.Migrations.CreateReplies do
  use Ecto.Migration

  def change do
    create table(:replies) do
      add :message, :string
      add :letter_id, references(:letters, on_delete: :nothing)

      timestamps(type: :utc_datetime)
    end

    create index(:replies, [:letter_id])
  end
end
