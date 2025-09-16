export default {
    scripts: {
        '@webfactoryde/cascading-select': [import.meta.resolve('@webfactoryde/cascading-select')],
        'slick-slider': [import.meta.resolve('slick-slider')],
        // 'lazysizes': [import.meta.resolve('lazysizes')], -> auskommentiert, potenzieller Konflikt mit dem Hauptprojekt
    },
    styles: {
        'slick-slider': [import.meta.resolve('slick-slider/slick/slick.css')],
        'slick-slider.theme': [import.meta.resolve('slick-slider/slick/slick-theme.css')]
    }
};
