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
                    demo_experiment_menu: {
                        table: 'sys_app_application'
                        id: '8f9f5af9b2d548d1987268d48e4c9f2d'
                    }
                    module_product_create: {
                        table: 'sys_app_module'
                        id: 'addc75c950e74ff6926255bba66bbd0b'
                    }
                    module_products: {
                        table: 'sys_app_module'
                        id: 'd394cfd6496b4e2cae7a00f99389a9ef'
                    }
                    module_products_active: {
                        table: 'sys_app_module'
                        id: 'b7bbc72d90b14f58b46926b025561179'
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
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '047548cf4dcf4a599a799450a51a7ae2'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'sku'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09bc20dc9d6742308adca226d563738a'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                            value: 'hardware'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0a6043f1348043149ed14b1905545c53'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'price'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '11c5cac56b714eb9a1364fb8772ea86d'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1d1bed6c30e1415f8a65c17d97f1648e'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                            value: 'software'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1d48d8dab8ba46c2b0ed7af476b1c871'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d1b86a5b050471988700a5115d325eb'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '30989db8a943453c860087ab868dcd86'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            caption: 'Product'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '30c8ac5bfcc04305bc2f76e6b279b33b'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '34b8cbd6fac14e7eacf89cae9c369ad1'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                            value: 'service'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3560323d6ca841158bdb0e843c851cf2'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '40120bdab71f4edfb42753bf69bf3620'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                            value: 'accessory'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '55aaebb4d2834d92b5062aa6a2d55ca4'
                        key: {
                            logical_table_name: 'x_snc_dm_experim_product'
                            col_name_string: 'sku'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '58383076f9d248c991d17b0edd1b8329'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'price'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '586fc90a62314b288f4e8b9fdb82f280'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ea91714eaf549d49bfe74aafd285912'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5f2955dc8a744463979f29db8837e041'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '64afe2638fab4c788f2b5444bd556bdd'
                        key: {
                            name: 'x_snc_dm_experim_product'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72183f8e2009497db91d7e0550eeddf4'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '721e5d61ebcd48ae8bfb59151339f549'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '734b11b8fadd45b691f293f374124002'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7cfcb2e1703140e99bc636eefef939b3'
                        key: {
                            sys_ui_form: {
                                id: 'c96d2bc9b850456397ecfd31def35492'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85101b6d93b44ee99048d6c4e9a5c000'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'sku'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a415a0b3cf0c4fa6a00fe9ce764404fb'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a82a9a0adb594d808124b3e49c57ccae'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sku'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a8a37309326043f1970bf8a1882c9fc9'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa83a8a41311412aa6954d84099f5655'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'acb3a7c2a02d4b97ba86b2f2a7dd5a72'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b39b41a466f64a23ac733c29f52305dd'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b441bebdd55d468e9d7a1ac3942ca41c'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b608d8b3125443879a83e3b5b41a074d'
                        key: {
                            name: 'x_snc_dm_experim_product'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c436c74b7ad844db807f409aa57ec607'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'price'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'c96d2bc9b850456397ecfd31def35492'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f245d463577348daabdc7de435d40fed'
                        key: {
                            sys_ui_section: {
                                id: '30989db8a943453c860087ab868dcd86'
                                key: {
                                    name: 'x_snc_dm_experim_product'
                                    caption: 'Product'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                ]
            }
        }
    }
}
