defmodule Backend.Letters.LetterPlacement do
  use Ecto.Schema
  import Ecto.Changeset

  schema "letter_placements" do
    field :in_bin, :boolean, default: false
    field :user_id, :id
    field :letter_id, :id
    field :collection_id, :id

    timestamps(type: :utc_datetime)
  end

  @doc false
  def changeset(letter_placement, attrs) do
    letter_placement
    |> cast(attrs, [:in_bin])
    |> validate_required([:in_bin])
  end
end
