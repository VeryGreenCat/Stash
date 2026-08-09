defmodule Backend.Letters.Reply do
  use Ecto.Schema
  import Ecto.Changeset

  schema "replies" do
    field :message, :string
    field :letter_id, :id

    timestamps(type: :utc_datetime)
  end

  @doc false
  def changeset(reply, attrs) do
    reply
    |> cast(attrs, [:message])
    |> validate_required([:message])
  end
end
