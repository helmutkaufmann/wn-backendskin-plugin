/* Mercator backend theme: small fixes to Winter's form markup.
   Copyright (c) 2026 Helmut Kaufmann (software@mercator.li). MIT, see LICENSE.
   Sections as panels: Winter renders a "section" field and the fields after it as plain siblings. This puts each
   section with its fields into one box, which theme.css draws as a titled panel.
   The box is a .form-group itself: Winter hides tabs that have no .form-group as direct child. */
(function () {
    function group(root) {
        root.querySelectorAll('.section-field').forEach(function (section) {
            var parent = section.parentElement
            if (!parent || !parent.matches('.tab-pane, .form-tabless-fields')) return
            // blocks and repeater items are panels already
            if (section.closest('.field-repeater-item, .mb-section')) return

            var fields = [], next = section.nextElementSibling
            while (next && next.matches('.form-group') && !next.matches('.section-field')) {
                fields.push(next)
                next = next.nextElementSibling
            }
            if (!fields.length) return

            var box = document.createElement('div')
            box.className = 'form-group span-full mb-section'
            parent.insertBefore(box, section)
            box.appendChild(section)
            fields.forEach(function (field) { box.appendChild(field) })
        })
    }

    // marks blocks and repeater items with fields in columns, see .mb-columns in theme.css
    function columns(root) {
        root.querySelectorAll('.field-repeater-form:not(.mb-columns) > .span-storm').forEach(function (field) {
            field.parentElement.classList.add('mb-columns')
        })
    }

    // Winter fills the colour squares only once each picker has started, seconds later on pages with many
    function colours(root) {
        root.querySelectorAll('.field-colorpicker [data-color-preview]').forEach(function (preview) {
            if (preview.style.background) return
            var value = preview.parentElement.querySelector('[data-color-value]')
            if (value) preview.style.background = (value.value || value.textContent).trim()
        })
    }

    // Winter escapes labels: '&nbsp;', used to keep a field in line with its neighbour, would show as text
    function emptyLabels(root) {
        root.querySelectorAll('.form-group > label').forEach(function (label) {
            if (label.textContent.trim() === '&nbsp;') label.textContent = '\u00a0'
        })
    }

    function prepare() {
        group(document)
        columns(document)
        colours(document)
        emptyLabels(document)
    }

    // deferred: the page is parsed, the fields are not started yet
    prepare()
    // popups, lazy tabs, refreshed forms; pages opened in a tab
    if (window.jQuery) window.jQuery(document).on('render initTab.oc.tab', prepare)
})()
