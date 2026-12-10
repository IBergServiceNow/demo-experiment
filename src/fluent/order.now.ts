import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ReferenceColumn,
    IntegerColumn,
    DateColumn,
    ChoiceColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

export const x_snc_dm_experim_order = Table({
    name: 'x_snc_dm_experim_order',
    label: 'Order',
    display: 'number',
    audit: true,
    schema: {
        number: StringColumn({
            label: 'Number',
            maxLength: 40,
            default: 'javascript:global.getNextObjNumberPadded();',
            readOnly: true,
        }),
        product: ReferenceColumn({
            label: 'Product',
            referenceTable: 'x_snc_dm_experim_product',
            mandatory: true,
            cascadeRule: 'restrict',
            useReferenceQualifier: 'simple',
            referenceQual: 'active=true',
        }),
        quantity: IntegerColumn({
            label: 'Quantity',
            default: 1,
            min: 1,
        }),
        order_date: DateColumn({
            label: 'Order Date',
        }),
        state: ChoiceColumn({
            label: 'State',
            dropdown: 'dropdown_without_none',
            default: 'open',
            choices: {
                open: 'Open',
                fulfilled: 'Fulfilled',
                cancelled: 'Cancelled',
            },
        }),
    },
    autoNumber: {
        prefix: 'ORD',
        number: 1000,
        numberOfDigits: 7,
    },
})

Form({
    table: 'x_snc_dm_experim_order',
    view: default_view,
    sections: [
        {
            caption: 'Order',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'product', type: 'table_field' },
                        { field: 'quantity', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'order_date', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
