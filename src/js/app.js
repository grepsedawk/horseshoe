import Rails from "@rails/ujs"
import * as Turbo from "@hotwired/turbo"
import { Application } from "@hotwired/stimulus"

Turbo.session.drive = false
Rails.start()
window.Stimulus = Application.start()
