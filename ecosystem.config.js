module.exports = {
    apps: [
        {
            name: 'funtec',
            script: 'node_modules/next/dist/bin/next',
            args: 'start -p 2021',
            exec_mode: 'cluster',
            instances: 'max',
            env: {
                NODE_ENV: 'production',
                PORT: 2021
            }
        }
    ]
};
