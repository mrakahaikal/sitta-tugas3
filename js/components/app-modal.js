Vue.component('app-modal', {
    template: '#tpl-modal',
    props: ['title'],
    methods: {
        close() {
            this.$emit('close');
        }
    }
});