import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    EmailColumn,
    UrlColumn,
    ChoiceColumn,
    BooleanColumn,
    Record,
    Form,
    default_view,
} from '@servicenow/sdk/core'

export const x_snc_dm_experim_supplier = Table({
    name: 'x_snc_dm_experim_supplier',
    label: 'Supplier',
    display: 'name',
    audit: true,
    schema: {
        name: StringColumn({
            label: 'Name',
            maxLength: 100,
            mandatory: true,
        }),
        contact_email: EmailColumn({
            label: 'Contact Email',
        }),
        phone: StringColumn({
            label: 'Phone',
            maxLength: 40,
        }),
        website: UrlColumn({
            label: 'Website',
        }),
        rating: ChoiceColumn({
            label: 'Rating',
            dropdown: 'dropdown_with_none',
            choices: {
                preferred: 'Preferred',
                approved: 'Approved',
                probation: 'On probation',
            },
        }),
        active: BooleanColumn({
            label: 'Active',
            default: true,
        }),
    },
})

Form({
    table: 'x_snc_dm_experim_supplier',
    view: default_view,
    sections: [
        {
            caption: 'Supplier',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'contact_email', type: 'table_field' },
                        { field: 'phone', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'website', type: 'table_field' },
                        { field: 'rating', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

// Related list: Products supplied by this supplier (implicit via product.supplier reference)
const supplierRelatedLists = Record({
    $id: Now.ID['supplier_related_lists'],
    table: 'sys_ui_related_list',
    data: {
        name: 'x_snc_dm_experim_supplier',
        view: 'Default view',
    },
})

Record({
    $id: Now.ID['supplier_products_related_list_entry'],
    table: 'sys_ui_related_list_entry',
    data: {
        list_id: supplierRelatedLists,
        position: 0,
        related_list: 'x_snc_dm_experim_product.supplier',
    },
})
