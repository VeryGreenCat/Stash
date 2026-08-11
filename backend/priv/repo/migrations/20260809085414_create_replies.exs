defmodule Backend.Repo.Migrations.CreateReplies do
  use Ecto.Migration

  def change do
    create table(:replies) do
      add(:message, :string, null: false)
      add(:letter_id, references(:letters, on_delete: :delete_all), null: false)

      timestamps(type: :utc_datetime)
    end

    create index(:replies, [:letter_id])
  end
end
