/* Mercator backend theme: form sections as panels.
   Copyright (c) 2026 Helmut Kaufmann (software@mercator.li). MIT, see LICENSE.
   Winter renders a "section" field and the fields after it as plain siblings. This puts each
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

    // deferred: the page is parsed, the fields are not started yet
    group(document)
    // popups, lazy tabs and refreshed forms
    if (window.jQuery) window.jQuery(document).on('render', function () { group(document) })
})()
