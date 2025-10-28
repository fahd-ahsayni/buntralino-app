
import Neutralino from '@neutralinojs/lib';

const App = () => {
    const toggleFullScreen = async () => {
        const status = await Neutralino.window.isFullScreen();
        if (status) {
            await Neutralino.window.exitFullScreen();
        } else {
            await Neutralino.window.setFullScreen();
        }
    };

    return (
        <div>
            <h1>Bonjour depuis React et Vite dsds !</h1>
            <div id="theBunCheck">Checking Bun connection...</div>
            <div style={{ marginTop: '20px' }}>
                <button onClick={() => (window as any).openDocs?.()}>
                    📖 Open Buntralino Docs
                </button>
                <button onClick={() => (window as any).openNeutralinoDocs?.()}>
                    📖 Open Neutralino Docs
                </button>
                <button onClick={() => (window as any).openViteDocs?.()}>
                    📖 Open Vite Docs
                </button>
                <button onClick={toggleFullScreen}>
                    ⛶ Toggle Fullscreen
                </button>
            </div>
        </div>
    );
};

export default App;
