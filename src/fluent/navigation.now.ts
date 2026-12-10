import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

export const demoExperimentMenu = ApplicationMenu({
    $id: Now.ID['demo_experiment_menu'],
    title: 'Demo Experiment',
    name: 'Demo Experiment',
    hint: 'Demo Experiment application navigation',
    description: 'Navigator menu for the Demo Experiment application.',
    roles: ['admin'],
    active: true,
    order: 100,
})

export const productsModule = Record({
    $id: Now.ID['module_products'],
    table: 'sys_app_module',
    data: {
        title: 'Products',
        application: demoExperimentMenu,
        link_type: 'LIST',
        name: 'x_snc_dm_experim_product',
        hint: 'Open the list of products',
        roles: ['admin'],
        active: true,
        order: 100,
    },
})

export const createProductModule = Record({
    $id: Now.ID['module_product_create'],
    table: 'sys_app_module',
    data: {
        title: 'Create New Product',
        application: demoExperimentMenu,
        link_type: 'NEW',
        name: 'x_snc_dm_experim_product',
        hint: 'Create a new product record',
        roles: ['admin'],
        active: true,
        order: 200,
    },
})

export const activeProductsModule = Record({
    $id: Now.ID['module_products_active'],
    table: 'sys_app_module',
    data: {
        title: 'Active Products',
        application: demoExperimentMenu,
        link_type: 'FILTER',
        name: 'x_snc_dm_experim_product',
        filter: 'active=true',
        hint: 'Open the list of active products',
        roles: ['admin'],
        active: true,
        order: 300,
    },
})

export const suppliersModule = Record({
    $id: Now.ID['module_suppliers'],
    table: 'sys_app_module',
    data: {
        title: 'Suppliers',
        application: demoExperimentMenu,
        link_type: 'LIST',
        name: 'x_snc_dm_experim_supplier',
        hint: 'Open the list of suppliers',
        roles: ['admin'],
        active: true,
        order: 400,
    },
})

export const createSupplierModule = Record({
    $id: Now.ID['module_supplier_create'],
    table: 'sys_app_module',
    data: {
        title: 'Create New Supplier',
        application: demoExperimentMenu,
        link_type: 'NEW',
        name: 'x_snc_dm_experim_supplier',
        hint: 'Create a new supplier record',
        roles: ['admin'],
        active: true,
        order: 500,
    },
})

export const ordersModule = Record({
    $id: Now.ID['module_orders'],
    table: 'sys_app_module',
    data: {
        title: 'Orders',
        application: demoExperimentMenu,
        link_type: 'LIST',
        name: 'x_snc_dm_experim_order',
        hint: 'Open the list of orders',
        roles: ['admin'],
        active: true,
        order: 600,
    },
})

export const createOrderModule = Record({
    $id: Now.ID['module_order_create'],
    table: 'sys_app_module',
    data: {
        title: 'Create New Order',
        application: demoExperimentMenu,
        link_type: 'NEW',
        name: 'x_snc_dm_experim_order',
        hint: 'Create a new order record',
        roles: ['admin'],
        active: true,
        order: 700,
    },
})
