defmodule Backend.Letters.Letter do
  use Ecto.Schema
  import Ecto.Changeset

  schema "letters" do
    field :body, :string
    field :friendship_id, :id

    timestamps(type: :utc_datetime)
  end

  @doc false
  def changeset(letter, attrs) do
    letter
    |> cast(attrs, [:body])
    |> validate_required([:body])
  end
end
