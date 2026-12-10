import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '376caacea65d4f649d3c5f834e252c58'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'a8947126950846a3a6c8ae92e04b035d'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '55c976819b9f47469685fb14cc47cebc'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b23898519f9e4b609acbbef377bbd9f6'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: '0e44ad3b2bea4370aff9c4e1c6f5af62'
                    }
                }
            }
        }
    }
}
