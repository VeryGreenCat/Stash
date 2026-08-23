defmodule BackendWeb.HealthController do
  use BackendWeb, :controller

  def livez(conn, _params) do
    json(conn, %{status: "ok"})
  end
end
