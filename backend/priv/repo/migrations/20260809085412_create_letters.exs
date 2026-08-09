defmodule Backend.Repo.Migrations.CreateLetters do
  use Ecto.Migration

  def change do
    create table(:letters) do
      add :body, :string
      add :friendship_id, references(:friendships, on_delete: :nothing)

      timestamps(type: :utc_datetime)
    end

    create index(:letters, [:friendship_id])
  end
end
