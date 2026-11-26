import debug from "debug";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

import App from "./components/App.jsx";
import resources from "./locales/index.js";


const logSocket = debug("chat:socket");

const init = async (socket) => {
    const i18n = i18next.createInstance();

    awaiti18n.use(initReactI18next).init({
        resources,
        fallbackLng: "ru",
    });

    socket.on("newMessege", logSocket);

    return (
        <I18nextProvider i18n={i18n}>
            <App />
        </I18nextProvider>
    );
};

export default init;