Vue.component('app-tooltip', {
    template: '#tpl-tooltip',
    props: {
        content: {
            type: String | Number,
            default: ''
        }
    },
    data() {
        return {
            isVisible: false
        };
    }
});