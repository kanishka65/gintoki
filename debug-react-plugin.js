try {
    const react = require('@vitejs/plugin-react');
    console.log('Type:', typeof react);
    console.log('Value:', react);
    console.log('Default:', react.default);
} catch (e) {
    console.error(e);
}
