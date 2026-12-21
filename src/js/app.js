import Rails from "@rails/ujs"
import "@hotwired/turbo"
import { Application } from "@hotwired/stimulus"

Rails.start()
window.Stimulus = Application.start()
