defmodule Backend.Repo.Migrations.CreateLetters do
  use Ecto.Migration

  def change do
    create table(:letters) do
      add(:body, :string, null: false)
      add(:friendship_id, references(:friendships, on_delete: :delete_all), null: false)

      timestamps(type: :utc_datetime)
    end

    create index(:letters, [:friendship_id])
  end
end
