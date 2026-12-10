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
                    module_order_create: {
                        table: 'sys_app_module'
                        id: 'b8d677d1ea78434d844ba48aec7dab78'
                    }
                    module_orders: {
                        table: 'sys_app_module'
                        id: 'b1f97909cda04d1aa9e813de2fd19444'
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
                    module_supplier_create: {
                        table: 'sys_app_module'
                        id: 'c6151f7a00204304b0445369c7e295e5'
                    }
                    module_suppliers: {
                        table: 'sys_app_module'
                        id: '5cf6020dac324368ada7f215f369b3d0'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b23898519f9e4b609acbbef377bbd9f6'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: '0e44ad3b2bea4370aff9c4e1c6f5af62'
                    }
                    supplier_products_related_list_entry: {
                        table: 'sys_ui_related_list_entry'
                        id: '773beb2efe6e4680a88931ce5f0cfee6'
                    }
                    supplier_related_lists: {
                        table: 'sys_ui_related_list'
                        id: 'b7ce6365943a4acbaf2ccfe42f190f0d'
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
                        table: 'sys_ui_element'
                        id: '058c9462021343cab9389581324f9c09'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '092f406692f74238847bc7770dd07fd0'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '09a4fe5c63504a6eb53101f37f9356f0'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'quantity'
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
                        deleted: true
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
                        table: 'sys_documentation'
                        id: '0f24339ceb1a41d9bf30b3f85fae3d9b'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0febe19b4a294d2bab866fa37ac4e59c'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'contact_email'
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
                        table: 'sys_dictionary'
                        id: '12526a3df5764d24b4fc2455893e5e86'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'rating'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '191d68979e3a4989accae04ef42d1ea5'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a173c70862443fa89121554c47520da'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'product'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b9236c948924a388ef17f2052401664'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'quantity'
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
                        deleted: true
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
                        table: 'sys_ui_element'
                        id: '1fef3a68ab7b406fa254b9b29041410a'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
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
                        table: 'sys_documentation'
                        id: '2d1b86a5b050471988700a5115d325eb'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f2f292f01734b0981735d1cd8d73068'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'website'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2f75298d2d334650aed092f74a7c9a98'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'rating'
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
                        id: '34f578ebad4a4cd59a426894646dc623'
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
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3560323d6ca841158bdb0e843c851cf2'
                        deleted: true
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
                        table: 'sys_dictionary'
                        id: '394d6c78a8d4415a9a4c4684c42ddbda'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3a4ffe3657444393a5e22d61ef22701e'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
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
                        table: 'sys_ui_element'
                        id: '3aaeabbb91be4152afa96f850480457e'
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
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3dfd1042239e4e4aab08b527127f05f6'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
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
                        table: 'sys_ui_section'
                        id: '414f67fb28f04868b156cae52c2bdebd'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            caption: 'Order'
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
                        id: '41b74ee38f4847bd97ee08466adabb9b'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'product'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '474fe2a3d9464e1bb013e7a6d4c44403'
                        key: {
                            category: 'x_snc_dm_experim_order'
                            prefix: 'ORD'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '475f95c2e5b1421f94c59c23170d7513'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'order_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '54519faa193147aaa30dc50947d18fa9'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'quantity'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '554a56f73ce34ed6991fc63c4aa34bdb'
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
                            element: 'supplier'
                            position: '3'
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
                        table: 'sys_ui_element'
                        id: '5b45227cf3164319a8c82902f8e84a78'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'phone'
                            position: '3'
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
                        table: 'sys_documentation'
                        id: '5ee5b312dc3940439cefdfdf9ddd5d61'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'website'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '5fe60b7339524b499289723198abff17'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '634ba8fc06c14b4b9aac3ff22cfbbfc7'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '5'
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
                        table: 'sys_documentation'
                        id: '6a62d4dd30b143adaa3c0978743ecc1c'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'product'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71f74b4161204b1796aefbf25ea7eadc'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rating'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '721740976f814d739f1d92483d075d4e'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'number'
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
                        table: 'sys_choice'
                        id: '73ff56e635da4f4dbb8467970fbc8a81'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'rating'
                            value: 'preferred'
                            language: 'en'
                            dependent_value: 'NULL'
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
                        table: 'sys_ui_section'
                        id: '832cd8363071460ea2255fcf8ce7ceed'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            caption: 'Supplier'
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
                        table: 'sys_dictionary'
                        id: '85101b6d93b44ee99048d6c4e9a5c000'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'sku'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89957a1ffdac49f3bf59841a0cb08268'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'state'
                            value: 'fulfilled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8acdca2a0ce443efaa4e135a0303447a'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'website'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8baac99364dc4ba092152011b0d78d77'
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
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c103041390e4184b41f784d975c3f96'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d17c5fe1e8449b5872f8a457879e634'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'phone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91a58fd3ce1f4309b58ec5c66da57665'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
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
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '936c5dbe9a7c43b0afb2a7e59ee5f9ef'
                        key: {
                            sys_ui_form: {
                                id: '9dad8ef9220d44d4b8040e70e8fa8346'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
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
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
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
                        table: 'sys_ui_form_section'
                        id: '93c5a6c11e5f4d929addb4b87ed793ff'
                        key: {
                            sys_ui_form: {
                                id: 'eb67a31cf2754abd98d9a10efaf597ca'
                                key: {
                                    name: 'x_snc_dm_experim_order'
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
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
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
                        id: '95bdb91fc6294e1db806dee3aafdc498'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9c10f6ed9e904def8f22104b63ff97dd'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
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
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '9dad8ef9220d44d4b8040e70e8fa8346'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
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
                        table: 'sys_dictionary'
                        id: '9e3722217dc74849ba662b8fe409c089'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'phone'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9e5c7c2d5d144c3ea4eeaea2f8f7a72e'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'state'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0c44b4922a745b688a2e6dba8f23947'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a14363ace4bc48bfa22bd473a4e1d647'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3542930b8864542a7abf74e932064ba'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'supplier'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a412482a01d647e18e8f259e9e80aaf9'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'name'
                            language: 'en'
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
                        table: 'sys_db_object'
                        id: 'a853fa04b4ed4c8ebf730bcfd524926c'
                        key: {
                            name: 'x_snc_dm_experim_order'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a8a37309326043f1970bf8a1882c9fc9'
                        deleted: true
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
                        id: 'aa29dc3b533d4d1881f18faf0023a1b6'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'order_date'
                            language: 'en'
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
                        table: 'sys_ui_element'
                        id: 'ad2e34a9528f48ecba7ce13eacd81ec7'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ae12cf15373b45df8aef81bb2a2cfbe4'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'state'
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
                        table: 'sys_documentation'
                        id: 'b3bc6691f4314d3f9cf3afe2c475a389'
                        key: {
                            name: 'x_snc_dm_experim_product'
                            element: 'supplier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b441bebdd55d468e9d7a1ac3942ca41c'
                        deleted: true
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
                        table: 'ua_table_licensing_config'
                        id: 'b548dadc12d74233a7c9eb9ca1f16aba'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b567a7774d424c43b24785c18be15fa3'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'order_date'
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
                        table: 'sys_choice'
                        id: 'bad9a897fb37481da3b46edac597e6e0'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'rating'
                            value: 'probation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'be8fcad22b244d29a0a22c428c13c955'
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
                            position: '9'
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
                        table: 'ua_table_licensing_config'
                        id: 'cac6cde7bbc6446eb26658d1b3abb7b2'
                        key: {
                            name: 'x_snc_dm_experim_order'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ce1d0687192445cabe31b101cc9cc7d2'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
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
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd1134c295e924d25a2a73d60ec1e38d0'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd4ecbc9d1caa429d920d887f863e485d'
                        key: {
                            sys_ui_section: {
                                id: '414f67fb28f04868b156cae52c2bdebd'
                                key: {
                                    name: 'x_snc_dm_experim_order'
                                    caption: 'Order'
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
                        table: 'sys_choice'
                        id: 'd7504c69cf6e415792fdf898fdf77e04'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'rating'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db0e0e639afa4714be642510646b454d'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df6bed2721a341bab8d69d46ae541acb'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'contact_email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e75ce4b25afd46d18b48e8a862158f6b'
                        key: {
                            name: 'x_snc_dm_experim_supplier'
                            element: 'rating'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'eb67a31cf2754abd98d9a10efaf597ca'
                        key: {
                            name: 'x_snc_dm_experim_order'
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
                        id: 'ed56e125483744bc97d49a023d37cc81'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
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
                        table: 'sys_ui_element'
                        id: 'f09d6c0f8b39462b8b28383d61b7ea66'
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
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f245d463577348daabdc7de435d40fed'
                        deleted: true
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
                    {
                        table: 'sys_ui_element'
                        id: 'f6e54b573ea34eb79ad40c59b3903608'
                        key: {
                            sys_ui_section: {
                                id: '832cd8363071460ea2255fcf8ce7ceed'
                                key: {
                                    name: 'x_snc_dm_experim_supplier'
                                    caption: 'Supplier'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'contact_email'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fae676d7aa8d4bdda2f86eaddc661f49'
                        key: {
                            name: 'x_snc_dm_experim_order'
                            element: 'state'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
