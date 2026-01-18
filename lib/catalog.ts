import { createCatalog } from '@json-render/core';
import { z } from 'zod';

export const catalog = createCatalog({
  components: {
    // ============================================
    // Layout Components
    // ============================================
    
    Card: {
      props: z.object({
        size: z.enum(['default', 'sm']).default('default'),
      }),
      hasChildren: true,
      description: 'Container with border and shadow for grouping content',
    },
    
    CardHeader: {
      props: z.object({}),
      hasChildren: true,
      description: 'Header section of a Card',
    },
    
    CardTitle: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Title text within CardHeader',
    },
    
    CardDescription: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Description text within CardHeader',
    },
    
    CardContent: {
      props: z.object({}),
      hasChildren: true,
      description: 'Main content area of a Card',
    },
    
    CardFooter: {
      props: z.object({}),
      hasChildren: true,
      description: 'Footer section of a Card with muted background',
    },
    
    CardAction: {
      props: z.object({}),
      hasChildren: true,
      description: 'Action area positioned in CardHeader',
    },
    
    Separator: {
      props: z.object({
        orientation: z.enum(['horizontal', 'vertical']).default('horizontal'),
      }),
      description: 'Visual divider between content sections',
    },

    // ============================================
    // Form Components
    // ============================================
    
    FieldSet: {
      props: z.object({}),
      hasChildren: true,
      description: 'Groups related form fields together',
    },
    
    FieldGroup: {
      props: z.object({}),
      hasChildren: true,
      description: 'Container for multiple fields with consistent spacing',
    },
    
    Field: {
      props: z.object({
        orientation: z.enum(['vertical', 'horizontal', 'responsive']).default('vertical'),
      }),
      hasChildren: true,
      description: 'Wrapper for a single form field with label and error states',
    },
    
    FieldLabel: {
      props: z.object({
        text: z.string(),
        htmlFor: z.string().optional(),
      }),
      hasChildren: true,
      description: 'Label for a form field',
    },
    
    FieldTitle: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Title text within a Field',
    },
    
    FieldDescription: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Helper text for a form field',
    },
    
    FieldError: {
      props: z.object({
        message: z.string().optional(),
      }),
      description: 'Error message for a form field',
    },
    
    FieldContent: {
      props: z.object({}),
      hasChildren: true,
      description: 'Content wrapper within a Field',
    },
    
    FieldSeparator: {
      props: z.object({
        text: z.string().optional(),
      }),
      description: 'Separator with optional text between fields',
    },
    
    Label: {
      props: z.object({
        text: z.string(),
        htmlFor: z.string().optional(),
      }),
      description: 'Basic label element',
    },
    
    Input: {
      props: z.object({
        type: z.enum(['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'date', 'time', 'datetime-local', 'file']).default('text'),
        placeholder: z.string().optional(),
        name: z.string().optional(),
        disabled: z.boolean().default(false),
        required: z.boolean().default(false),
        valuePath: z.string().optional(),
      }),
      description: 'Text input field with various types',
    },
    
    Textarea: {
      props: z.object({
        placeholder: z.string().optional(),
        name: z.string().optional(),
        disabled: z.boolean().default(false),
        required: z.boolean().default(false),
        rows: z.number().optional(),
        valuePath: z.string().optional(),
      }),
      description: 'Multi-line text input with auto-sizing',
    },
    
    InputGroup: {
      props: z.object({}),
      hasChildren: true,
      description: 'Groups input with addons and buttons',
    },
    
    InputGroupAddon: {
      props: z.object({
        align: z.enum(['inline-start', 'inline-end', 'block-start', 'block-end']).default('inline-start'),
      }),
      hasChildren: true,
      description: 'Addon content for InputGroup (icons, text, buttons)',
    },
    
    InputGroupInput: {
      props: z.object({
        placeholder: z.string().optional(),
        type: z.enum(['text', 'email', 'password', 'number', 'tel', 'url', 'search']).default('text'),
        disabled: z.boolean().default(false),
        valuePath: z.string().optional(),
      }),
      description: 'Input element within InputGroup',
    },
    
    InputGroupTextarea: {
      props: z.object({
        placeholder: z.string().optional(),
        disabled: z.boolean().default(false),
        valuePath: z.string().optional(),
      }),
      description: 'Textarea element within InputGroup',
    },
    
    InputGroupButton: {
      props: z.object({
        variant: z.enum(['default', 'outline', 'secondary', 'ghost', 'destructive', 'link']).default('ghost'),
        size: z.enum(['xs', 'sm', 'icon-xs', 'icon-sm']).default('xs'),
        type: z.enum(['button', 'submit', 'reset']).default('button'),
      }),
      hasChildren: true,
      description: 'Button within InputGroup',
    },
    
    InputGroupText: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Static text within InputGroup',
    },

    // ============================================
    // Select Components
    // ============================================
    
    Select: {
      props: z.object({
        name: z.string().optional(),
        disabled: z.boolean().default(false),
        required: z.boolean().default(false),
        valuePath: z.string().optional(),
      }),
      hasChildren: true,
      description: 'Dropdown select component',
    },
    
    SelectTrigger: {
      props: z.object({
        size: z.enum(['sm', 'default']).default('default'),
        placeholder: z.string().optional(),
      }),
      hasChildren: true,
      description: 'Trigger button for Select dropdown',
    },
    
    SelectValue: {
      props: z.object({
        placeholder: z.string().optional(),
      }),
      description: 'Displays selected value in SelectTrigger',
    },
    
    SelectContent: {
      props: z.object({
        side: z.enum(['top', 'bottom', 'left', 'right']).default('bottom'),
        align: z.enum(['start', 'center', 'end']).default('center'),
      }),
      hasChildren: true,
      description: 'Dropdown popup content for Select',
    },
    
    SelectGroup: {
      props: z.object({}),
      hasChildren: true,
      description: 'Groups related select items',
    },
    
    SelectLabel: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Label for a SelectGroup',
    },
    
    SelectItem: {
      props: z.object({
        value: z.string(),
        label: z.string(),
        disabled: z.boolean().default(false),
      }),
      description: 'Individual option in Select dropdown',
    },
    
    SelectSeparator: {
      props: z.object({}),
      description: 'Visual separator between select items',
    },

    // ============================================
    // Combobox Components
    // ============================================
    
    Combobox: {
      props: z.object({
        name: z.string().optional(),
        disabled: z.boolean().default(false),
        valuePath: z.string().optional(),
      }),
      hasChildren: true,
      description: 'Searchable dropdown with autocomplete',
    },
    
    ComboboxInput: {
      props: z.object({
        placeholder: z.string().optional(),
        disabled: z.boolean().default(false),
        showTrigger: z.boolean().default(true),
        showClear: z.boolean().default(false),
      }),
      hasChildren: true,
      description: 'Input field for Combobox with optional trigger and clear buttons',
    },
    
    ComboboxContent: {
      props: z.object({
        side: z.enum(['top', 'bottom', 'left', 'right']).default('bottom'),
        align: z.enum(['start', 'center', 'end']).default('start'),
      }),
      hasChildren: true,
      description: 'Dropdown popup content for Combobox',
    },
    
    ComboboxList: {
      props: z.object({}),
      hasChildren: true,
      description: 'Scrollable list container for Combobox items',
    },
    
    ComboboxItem: {
      props: z.object({
        value: z.string(),
        label: z.string(),
        disabled: z.boolean().default(false),
      }),
      description: 'Individual option in Combobox dropdown',
    },
    
    ComboboxGroup: {
      props: z.object({}),
      hasChildren: true,
      description: 'Groups related combobox items',
    },
    
    ComboboxLabel: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Label for a ComboboxGroup',
    },
    
    ComboboxEmpty: {
      props: z.object({
        text: z.string().default('No results found'),
      }),
      description: 'Empty state when no items match search',
    },
    
    ComboboxSeparator: {
      props: z.object({}),
      description: 'Visual separator between combobox items',
    },
    
    ComboboxChips: {
      props: z.object({}),
      hasChildren: true,
      description: 'Multi-select chips container',
    },
    
    ComboboxChip: {
      props: z.object({
        value: z.string(),
        label: z.string(),
        showRemove: z.boolean().default(true),
      }),
      description: 'Individual chip in multi-select Combobox',
    },

    // ============================================
    // Button Components
    // ============================================
    
    Button: {
      props: z.object({
        variant: z.enum(['default', 'outline', 'secondary', 'ghost', 'destructive', 'link']).default('default'),
        size: z.enum(['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg']).default('default'),
        disabled: z.boolean().default(false),
        type: z.enum(['button', 'submit', 'reset']).default('button'),
        text: z.string().optional(),
      }),
      hasChildren: true,
      description: 'Interactive button with multiple variants and sizes',
    },
    
    Badge: {
      props: z.object({
        variant: z.enum(['default', 'secondary', 'destructive', 'outline', 'ghost', 'link']).default('default'),
        text: z.string(),
      }),
      description: 'Small status indicator or label',
    },

    // ============================================
    // Dialog Components
    // ============================================
    
    AlertDialog: {
      props: z.object({
        open: z.boolean().optional(),
      }),
      hasChildren: true,
      description: 'Modal dialog for important confirmations',
    },
    
    AlertDialogTrigger: {
      props: z.object({}),
      hasChildren: true,
      description: 'Element that triggers the AlertDialog',
    },
    
    AlertDialogContent: {
      props: z.object({
        size: z.enum(['default', 'sm']).default('default'),
      }),
      hasChildren: true,
      description: 'Main content container of AlertDialog',
    },
    
    AlertDialogHeader: {
      props: z.object({}),
      hasChildren: true,
      description: 'Header section of AlertDialog',
    },
    
    AlertDialogMedia: {
      props: z.object({}),
      hasChildren: true,
      description: 'Media/icon container in AlertDialog header',
    },
    
    AlertDialogTitle: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Title of the AlertDialog',
    },
    
    AlertDialogDescription: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Description text in AlertDialog',
    },
    
    AlertDialogFooter: {
      props: z.object({}),
      hasChildren: true,
      description: 'Footer section with action buttons',
    },
    
    AlertDialogAction: {
      props: z.object({
        variant: z.enum(['default', 'outline', 'secondary', 'ghost', 'destructive', 'link']).default('default'),
        size: z.enum(['default', 'xs', 'sm', 'lg']).default('default'),
        text: z.string(),
      }),
      description: 'Primary action button in AlertDialog',
    },
    
    AlertDialogCancel: {
      props: z.object({
        variant: z.enum(['default', 'outline', 'secondary', 'ghost', 'destructive', 'link']).default('outline'),
        size: z.enum(['default', 'xs', 'sm', 'lg']).default('default'),
        text: z.string(),
      }),
      description: 'Cancel/dismiss button in AlertDialog',
    },

    // ============================================
    // Dropdown Menu Components
    // ============================================
    
    DropdownMenu: {
      props: z.object({}),
      hasChildren: true,
      description: 'Dropdown menu for contextual actions',
    },
    
    DropdownMenuTrigger: {
      props: z.object({}),
      hasChildren: true,
      description: 'Element that triggers the dropdown menu',
    },
    
    DropdownMenuContent: {
      props: z.object({
        side: z.enum(['top', 'bottom', 'left', 'right']).default('bottom'),
        align: z.enum(['start', 'center', 'end']).default('start'),
      }),
      hasChildren: true,
      description: 'Popup content container for DropdownMenu',
    },
    
    DropdownMenuGroup: {
      props: z.object({}),
      hasChildren: true,
      description: 'Groups related menu items',
    },
    
    DropdownMenuLabel: {
      props: z.object({
        text: z.string(),
        inset: z.boolean().default(false),
      }),
      description: 'Label for a menu group',
    },
    
    DropdownMenuItem: {
      props: z.object({
        inset: z.boolean().default(false),
        variant: z.enum(['default', 'destructive']).default('default'),
        disabled: z.boolean().default(false),
        text: z.string(),
      }),
      hasChildren: true,
      description: 'Individual action item in dropdown menu',
    },
    
    DropdownMenuCheckboxItem: {
      props: z.object({
        checked: z.boolean().default(false),
        text: z.string(),
        disabled: z.boolean().default(false),
      }),
      description: 'Checkbox item in dropdown menu',
    },
    
    DropdownMenuRadioGroup: {
      props: z.object({
        value: z.string().optional(),
      }),
      hasChildren: true,
      description: 'Radio group within dropdown menu',
    },
    
    DropdownMenuRadioItem: {
      props: z.object({
        value: z.string(),
        text: z.string(),
        disabled: z.boolean().default(false),
      }),
      description: 'Radio item in dropdown menu',
    },
    
    DropdownMenuSeparator: {
      props: z.object({}),
      description: 'Visual separator between menu items',
    },
    
    DropdownMenuShortcut: {
      props: z.object({
        text: z.string(),
      }),
      description: 'Keyboard shortcut hint in menu item',
    },
    
    DropdownMenuSub: {
      props: z.object({}),
      hasChildren: true,
      description: 'Submenu container',
    },
    
    DropdownMenuSubTrigger: {
      props: z.object({
        inset: z.boolean().default(false),
        text: z.string(),
      }),
      hasChildren: true,
      description: 'Trigger for submenu',
    },
    
    DropdownMenuSubContent: {
      props: z.object({
        side: z.enum(['top', 'bottom', 'left', 'right']).default('right'),
        align: z.enum(['start', 'center', 'end']).default('start'),
      }),
      hasChildren: true,
      description: 'Content container for submenu',
    },
  },
  
  actions: {
    submit_form: {
      params: z.object({
        formId: z.string(),
      }),
      description: 'Submit a form by its ID',
    },
    
    navigate: {
      params: z.object({
        path: z.string(),
      }),
      description: 'Navigate to a different route',
    },
    
    set_value: {
      params: z.object({
        path: z.string(),
        value: z.unknown(),
      }),
      description: 'Set a value in the data model',
    },
    
    toggle: {
      params: z.object({
        path: z.string(),
      }),
      description: 'Toggle a boolean value in the data model',
    },
    
    open_dialog: {
      params: z.object({
        dialogId: z.string(),
      }),
      description: 'Open a dialog by its ID',
    },
    
    close_dialog: {
      params: z.object({
        dialogId: z.string(),
      }),
      description: 'Close a dialog by its ID',
    },
    
    export_data: {
      params: z.object({
        format: z.enum(['csv', 'pdf', 'json']),
        dataPath: z.string().optional(),
      }),
      description: 'Export data in specified format',
    },
  },
});