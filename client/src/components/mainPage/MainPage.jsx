// File was created by Vladyslav Doroshenko

// And later modified by Yuliia Vovk
import { useState } from "react"
import { useLanguage } from '../../i18n/useLanguage.js'
import Ship from "../ship/Ship.jsx"
import ProfileMenu from "../profileMenu/ProfileMenu.jsx"
import Button from "../button/Button.jsx"
import "./mainPage.css"
import { Navigate, useLocation, useNavigate } from "react-router"


function MainPage({ lobby, onPlayWithPC, gameError }) {
    const { t } = useLanguage()

    const navigate = useNavigate()
    const location = useLocation()

    const pathToView = {
        "/": "home",
        "/lobby": "lobby",
        "/lobby/join": "join",
        "/lobby/create": "create",
    }

    const lobbyView = pathToView[location.pathname] ?? "home"

    const [lobbyCode, setLobbyCode] = useState(() =>
        new URLSearchParams(location.search).get("code") ?? ""
    )
    const { game, pending, error, connectionError, openLobby } = lobby
    const [message, setMessage] = useState("")

    const handleCopy = async (value) => {
        try {
            await navigator.clipboard.writeText(value)
            setMessage(t("lobby.copied"))
        } catch {
            setMessage(t("lobby.copyFailed"))
        }
    }

    const handleCreate = async () => {
        setMessage("")
        if (await openLobby()) navigate("/lobby/create")
    }

    const handleJoin = async (event) => {
        event.preventDefault()
        if (await openLobby(lobbyCode)) navigate("/ready")
    }

    const handleBack = () => {
        setLobbyCode("")
        setMessage("")
        navigate("/lobby")
    }

    if (lobbyView === "create" && game?.players.opponent) {
        return <Navigate to="/ready" replace />
    }

    return (
        <>
            <div className="main-page">
                <Ship />
                <ProfileMenu />

                <div className="main-page-content">
                    <h1 className="main-page-title">{t("app.title")}</h1>
                    {(error || connectionError || gameError) && (
                        <p role="alert"
                           className="lobby-message">
                           {error || connectionError ? t(error || connectionError) : gameError}</p>
                    )}

                    {/* STATE 1 - HOME */}
                    {lobbyView === "home" && (
                        <>
                            <div className="main-page-dialogue">
                                <h2 className="mainPageh1">{t("menu.play")}</h2>

                                <div className="main-page-button-container">
                                    <Button variant="light" onClick={onPlayWithPC}>
                                        {t("menu.computer")}
                                    </Button>

                                    <Button
                                        variant="dark"
                                        onClick={() => navigate("/lobby")}
                                    >
                                        {t("menu.twoPlayers")}
                                    </Button>
                                </div>
                            </div>

                            <div style={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "0.5rem"
                            }}>
                                <Button
                                    className="main-page-rules"
                                    variant="light"
                                    to="/rules"
                                >
                                    {t("nav.rules")}
                                </Button>

                                <Button
                                    className="main-page-rules"
                                    variant="light"
                                    to="/settings"
                                >
                                    {t("nav.settings")}
                                </Button>
                            </div>
                        </>
                    )}

                    {/* STATE 2 - LOBBY */}
                    {lobbyView === "lobby" && (
                        <>
                            <div className="main-page-dialogue lobby-dialogue">
                                <h2 className="mainPageh1">{t("lobby.title")}</h2>
                                <div className="lobby-buttons">
                                    <div style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "8rem",
                                        minWidth: "8rem",
                                        alignItems: "stretch",
                                        gap: "0.5rem"
                                    }}>
                                        <Button style={{ width: "100%", padding: "0.5rem 1rem" }}
                                            variant="light"
                                            onClick={() => navigate("/lobby/join")}
                                        >
                                            {t("lobby.join")}
                                        </Button>

                                        <Button style={{ width: "100%", padding: "0.5rem 1rem" }}
                                            variant="dark"
                                            onClick={handleCreate}
                                            disabled={pending}
                                        >
                                            {t("lobby.create")}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* STATE 3 - JOIN LOBBY */}
                    {lobbyView === "join" && (
                        <>
                            <div className="main-page-dialogue lobby-dialogue">
                                <form className="lobby-form" onSubmit={handleJoin}>

                                    <h2 className="mainPageh1">{t("lobby.joinTitle")}</h2>

                                    <label htmlFor="lobby-code">
                                        {t("lobby.code")}
                                    </label>

                                    <input
                                        style={{ textTransform: "uppercase",
                                                 alignContent: "center",
                                                 width: "100%",
                                                 height: "2rem"}}
                                        id="lobby-code"
                                        type="text"
                                        value={lobbyCode}
                                        onChange={(e) => setLobbyCode(e.target.value)}
                                        placeholder={t("lobby.placeholder")}
                                        required
                                    />

                                    <p className="lobby-hint">
                                        {t("lobby.hint")}
                                    </p>

                                    <Button variant="dark"
                                            type="submit"
                                            disabled={pending}
                                            style={{ width: "100%", padding: "0.5rem 1rem" }} >

                                        {t("lobby.joinButton")}
                                    </Button>
                                    {message && (
                                        <p role="status" className="lobby-message">
                                            {message}
                                        </p>
                                    )}
                                </form>
                            </div>
                        </>
                    )}

                    {/* STATE 4 - CREATE LOBBY */}
                    {lobbyView === "create" && !game && <Navigate to="/lobby" replace />}
                    {lobbyView === "create" && game && (
                        <>
                            <div className="main-page-dialogue lobby-dialogue">
                                <div className="lobby-form">
                                    <h2 className="mainPageh1">{t("lobby.createTitle")}</h2>

                                    <label htmlFor="invite-code">
                                        {t("lobby.yourCode")}
                                    </label>

                                    <button
                                        type="button"
                                        id="invite-code"
                                        className="lobby-generated-code"
                                        aria-label={t("lobby.copyCode")}
                                        title={t("lobby.copyCodeHint")}
                                        onClick={() => handleCopy(game.id)}
                                    >
                                        {game.id}
                                        <svg className="lobby-copy-icon" viewBox="0 0 24 24" aria-hidden="true">
                                            <rect x="9" y="9" width="11" height="11" rx="2" />
                                            <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                                        </svg>
                                    </button>

                                    <Button
                                        variant="light"
                                        style={{ alignSelf: "center" }}
                                        onClick={() => handleCopy(`${window.location.origin}/lobby/join?code=${game.id}`)}>
                                        {t("lobby.copyLink")}
                                    </Button>

                                    <p className="lobby-hint">
                                        {t("lobby.shareHint")}
                                    </p>
                                    <p role="status" className="lobby-waiting">{t("lobby.waiting")}</p>
                                </div>
                            </div>
                        </>
                    )}

                    {/* BACK BUTTON */}
                    {lobbyView !== "home" && (
                        <Button
                            style={{ width: "40%", padding: "0.5rem 1rem" }}
                            className="lobby-back"
                            onClick={() => {
                                if (lobbyView === "lobby") {
                                    navigate("/")
                                } else {
                                    handleBack()
                                }
                            }}
                        >
                            {t("nav.back")}
                        </Button>
                    )}
                </div>
            </div>
        </>
    )
}

export default MainPage
