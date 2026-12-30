import {Theme} from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Icon from './components/Icon.vue';
import KeyboardPager from './components/KeyboardPager.vue';
import './styles.css';
import {h} from 'vue';

export default {
    extends: DefaultTheme,
    Layout: () => {
        return h(DefaultTheme.Layout, null, {
            'doc-before': () => h(KeyboardPager)
        });
    },
    enhanceApp({app}) {
        app.component('Icon', Icon);
        app.component('KeyboardPager', KeyboardPager);
    }
} satisfies Theme;
