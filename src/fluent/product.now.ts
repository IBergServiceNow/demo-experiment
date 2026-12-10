import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    MultiLineTextColumn,
    DecimalColumn,
    BooleanColumn,
    ChoiceColumn,
    ReferenceColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

export const x_snc_dm_experim_product = Table({
    name: 'x_snc_dm_experim_product',
    label: 'Product demo',
    display: 'name',
    audit: true,
    extensible: true,
    schema: {
        name: StringColumn({
            label: 'Name',
            maxLength: 100,
            mandatory: true,
        }),
        sku: StringColumn({
            label: 'SKU',
            maxLength: 40,
        }),
        category: ChoiceColumn({
            label: 'Category',
            dropdown: 'dropdown_with_none',
            choices: {
                hardware: 'Hardware',
                software: 'Software',
                service: 'Service',
                accessory: 'Accessory',
            },
        }),
        price: DecimalColumn({
            label: 'Price',
        }),
        supplier: ReferenceColumn({
            label: 'Supplier',
            referenceTable: 'x_snc_dm_experim_supplier',
            cascadeRule: 'clear',
            useReferenceQualifier: 'simple',
            referenceQual: 'active=true',
        }),
        active: BooleanColumn({
            label: 'Active',
            default: true,
        }),
        description: MultiLineTextColumn({
            label: 'Description',
            maxLength: 4000,
        }),
    },
    index: [{ name: 'sku_idx', unique: false, element: 'sku' }],
})

Form({
    table: 'x_snc_dm_experim_product',
    view: default_view,
    sections: [
        {
            caption: 'Product',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'sku', type: 'table_field' },
                        { field: 'supplier', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'category', type: 'table_field' },
                        { field: 'price', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'description', type: 'table_field' }],
                },
            ],
        },
    ],
})
