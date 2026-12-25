// Buefy does not ship global component types, so templates get them from here.
// BToast and BSnackbar are missing on purpose: Buefy does not register them globally, so import them.
import type * as Buefy from 'buefy'

declare module 'vue' {
  interface GlobalComponents {
    BAutocomplete: typeof Buefy.BAutocomplete
    BBadge: typeof Buefy.BBadge
    BBreadcrumb: typeof Buefy.BBreadcrumb
    BBreadcrumbItem: typeof Buefy.BBreadcrumbItem
    BButton: typeof Buefy.BButton
    BCarousel: typeof Buefy.BCarousel
    BCarouselItem: typeof Buefy.BCarouselItem
    BCarouselList: typeof Buefy.BCarouselList
    BCheckbox: typeof Buefy.BCheckbox
    BCheckboxButton: typeof Buefy.BCheckboxButton
    BClockpicker: typeof Buefy.BClockpicker
    BCollapse: typeof Buefy.BCollapse
    BColorpicker: typeof Buefy.BColorpicker
    BDatepicker: typeof Buefy.BDatepicker
    BDatetimepicker: typeof Buefy.BDatetimepicker
    BDialog: typeof Buefy.BDialog
    BDropdown: typeof Buefy.BDropdown
    BDropdownItem: typeof Buefy.BDropdownItem
    BField: typeof Buefy.BField
    BIcon: typeof Buefy.BIcon
    BImage: typeof Buefy.BImage
    BInput: typeof Buefy.BInput
    BLoading: typeof Buefy.BLoading
    BMenu: typeof Buefy.BMenu
    BMenuItem: typeof Buefy.BMenuItem
    BMenuList: typeof Buefy.BMenuList
    BMessage: typeof Buefy.BMessage
    BModal: typeof Buefy.BModal
    BNavbar: typeof Buefy.BNavbar
    BNavbarDropdown: typeof Buefy.BNavbarDropdown
    BNavbarItem: typeof Buefy.BNavbarItem
    BNotification: typeof Buefy.BNotification
    BNumberinput: typeof Buefy.BNumberinput
    BPagination: typeof Buefy.BPagination
    BPaginationButton: typeof Buefy.BPaginationButton
    BProgress: typeof Buefy.BProgress
    BProgressBar: typeof Buefy.BProgressBar
    BRadio: typeof Buefy.BRadio
    BRadioButton: typeof Buefy.BRadioButton
    BRate: typeof Buefy.BRate
    BSelect: typeof Buefy.BSelect
    BSidebar: typeof Buefy.BSidebar
    BSkeleton: typeof Buefy.BSkeleton
    BSlider: typeof Buefy.BSlider
    BSliderTick: typeof Buefy.BSliderTick
    BStepItem: typeof Buefy.BStepItem
    BSteps: typeof Buefy.BSteps
    BSwitch: typeof Buefy.BSwitch
    BTabItem: typeof Buefy.BTabItem
    BTable: typeof Buefy.BTable
    BTableColumn: typeof Buefy.BTableColumn
    BTabs: typeof Buefy.BTabs
    BTag: typeof Buefy.BTag
    BTaginput: typeof Buefy.BTaginput
    BTaglist: typeof Buefy.BTaglist
    BThemeSwitcher: typeof Buefy.BThemeSwitcher
    BTimepicker: typeof Buefy.BTimepicker
    BTooltip: typeof Buefy.BTooltip
    BTree: typeof Buefy.BTree
    BUpload: typeof Buefy.BUpload
  }
}
