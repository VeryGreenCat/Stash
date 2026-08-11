defmodule Backend.Repo.Migrations.CreateLetterPlacements do
  use Ecto.Migration

  def change do
    create table(:letter_placements) do
      add(:in_bin, :boolean, default: false, null: false)
      add(:user_id, references(:users, on_delete: :delete_all), null: false)
      add(:letter_id, references(:letters, on_delete: :delete_all), null: false)
      add(:collection_id, references(:collections, on_delete: :nilify_all))

      timestamps(type: :utc_datetime)
    end

    create index(:letter_placements, [:user_id])
    create index(:letter_placements, [:letter_id])
    create index(:letter_placements, [:collection_id])
    create unique_index(:letter_placements, [:user_id, :letter_id])
  end
end
