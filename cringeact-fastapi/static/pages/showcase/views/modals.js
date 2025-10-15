import { Component } from '/cringeact/core.js';
import { Modal } from '/cringeact/components/feedback.js';
import { Button } from '/cringeact/index.js';

/**
 * Modals Showcase Component
 * Demonstrates modal dialogs with various sizes, content types, and behaviors
 */
export class ModalsShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Modal instances
    this.basicModal = null;
    this.confirmModal = null;
    this.formModal = null;
    this.fullscreenModal = null;
    this.scrollableModal = null;
    this.customModal = null;
    this.stackedModal1 = null;
    this.stackedModal2 = null;
    this.noBackdropModal = null;

    // Form state for modal form
    this.formData = {
      modalName: '',
      modalEmail: ''
    };

    // Initialize components after build() runs
    this.initializeComponents();
  }

  initializeComponents() {
    // Basic Modal
    this.basicModal = new Modal(this.$el.find('.modal-basic'), {
      title: 'Basic Modal',
      className: 'max-w-lg'
    }, [
      `<div class="text-gray-600">
        <p class="mb-4">This is a basic modal dialog. It demonstrates the core functionality of the Modal component.</p>
        <p class="mb-4">Features:</p>
        <ul class="list-disc list-inside space-y-1 ml-2">
          <li>Backdrop overlay</li>
          <li>Close button in header</li>
          <li>Close on ESC key</li>
          <li>Close on backdrop click</li>
          <li>Smooth animations</li>
        </ul>
      </div>
      <div class="mt-6 flex justify-end space-x-3">
        <button class="modal-basic-close px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
          Close
        </button>
        <button class="modal-basic-ok px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          OK
        </button>
      </div>`
    ]);

    // Confirmation Modal
    this.confirmModal = new Modal(this.$el.find('.modal-confirm'), {
      title: 'Confirm Action',
      className: 'max-w-md'
    }, [
      `<div class="flex items-start mb-4">
        <div class="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
          <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
        </div>
        <div class="ml-4">
          <h4 class="text-lg font-medium text-gray-900 mb-2">Delete Item?</h4>
          <p class="text-sm text-gray-600">
            Are you sure you want to delete this item? This action cannot be undone and all associated data will be permanently removed.
          </p>
        </div>
      </div>
      <div class="mt-6 flex justify-end space-x-3">
        <button class="modal-confirm-cancel px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button class="modal-confirm-delete px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
          Delete
        </button>
      </div>`
    ]);

    // Form Modal
    this.formModal = new Modal(this.$el.find('.modal-form'), {
      title: 'Add New User',
      className: 'max-w-md'
    }, [
      `<form class="modal-form-content space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            class="modal-form-name w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter name"
            required
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            class="modal-form-email w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter email"
            required
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
          <select class="modal-form-role w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="">Select a role</option>
            <option value="admin">Administrator</option>
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
          </select>
        </div>
        <div class="form-result text-sm hidden"></div>
        <div class="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            class="modal-form-cancel px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="modal-form-submit px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Save User
          </button>
        </div>
      </form>`
    ]);

    // Fullscreen Modal
    this.fullscreenModal = new Modal(this.$el.find('.modal-fullscreen'), {
      title: 'Fullscreen Modal',
      className: 'max-w-full w-full h-full m-0 rounded-none'
    }, [
      `<div class="text-gray-600 h-full overflow-y-auto">
        <div class="max-w-4xl mx-auto">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Fullscreen Content</h3>
          <p class="mb-4">This modal takes up the entire viewport. Perfect for immersive experiences or detailed content.</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div class="bg-gray-50 p-6 rounded-lg">
              <h4 class="font-semibold text-gray-900 mb-2">Feature 1</h4>
              <p class="text-sm text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div class="bg-gray-50 p-6 rounded-lg">
              <h4 class="font-semibold text-gray-900 mb-2">Feature 2</h4>
              <p class="text-sm text-gray-600">Sed do eiusmod tempor incididunt ut labore et dolore.</p>
            </div>
            <div class="bg-gray-50 p-6 rounded-lg">
              <h4 class="font-semibold text-gray-900 mb-2">Feature 3</h4>
              <p class="text-sm text-gray-600">Ut enim ad minim veniam, quis nostrud exercitation.</p>
            </div>
            <div class="bg-gray-50 p-6 rounded-lg">
              <h4 class="font-semibold text-gray-900 mb-2">Feature 4</h4>
              <p class="text-sm text-gray-600">Duis aute irure dolor in reprehenderit in voluptate.</p>
            </div>
          </div>

          <div class="mt-8 flex justify-end">
            <button class="modal-fullscreen-close px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>`
    ]);

    // Scrollable Modal
    this.scrollableModal = new Modal(this.$el.find('.modal-scrollable'), {
      title: 'Scrollable Content',
      className: 'max-w-2xl max-h-[80vh]'
    }, [
      `<div class="text-gray-600 overflow-y-auto max-h-[60vh]">
        <h3 class="text-lg font-semibold text-gray-900 mb-3">Terms and Conditions</h3>
        <div class="space-y-4 text-sm">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          <h4 class="font-semibold text-gray-900 mt-4">1. Acceptance of Terms</h4>
          <p>By accessing and using this service, you accept and agree to be bound by the terms and provision of this agreement.</p>
          <h4 class="font-semibold text-gray-900 mt-4">2. Use License</h4>
          <p>Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only.</p>
          <h4 class="font-semibold text-gray-900 mt-4">3. Disclaimer</h4>
          <p>The materials are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>
          <h4 class="font-semibold text-gray-900 mt-4">4. Limitations</h4>
          <p>In no event shall we or our suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials.</p>
          <h4 class="font-semibold text-gray-900 mt-4">5. Revisions</h4>
          <p>We may revise these terms of service at any time without notice. By using this service you are agreeing to be bound by the then current version of these terms of service.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </div>
      </div>
      <div class="mt-6 flex justify-end space-x-3 border-t border-gray-200 pt-4">
        <button class="modal-scrollable-decline px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
          Decline
        </button>
        <button class="modal-scrollable-accept px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          Accept
        </button>
      </div>`
    ]);

    // Custom Content Modal
    this.customModal = new Modal(this.$el.find('.modal-custom'), {
      title: 'Custom Content',
      className: 'max-w-3xl'
    }, [
      `<div class="text-gray-600">
        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white">
            <div class="text-3xl mb-2">📊</div>
            <div class="text-2xl font-bold">2,547</div>
            <div class="text-sm opacity-90">Total Users</div>
          </div>
          <div class="bg-gradient-to-br from-green-500 to-teal-600 rounded-lg p-6 text-white">
            <div class="text-3xl mb-2">💰</div>
            <div class="text-2xl font-bold">$12,458</div>
            <div class="text-sm opacity-90">Revenue</div>
          </div>
        </div>

        <div class="bg-gray-50 rounded-lg p-4 mb-4">
          <h4 class="font-semibold text-gray-900 mb-2">Recent Activity</h4>
          <div class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span>New user registration</span>
              <span class="text-gray-500">2 min ago</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span>Payment received</span>
              <span class="text-gray-500">15 min ago</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span>Support ticket resolved</span>
              <span class="text-gray-500">1 hour ago</span>
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <button class="modal-custom-close px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Done
          </button>
        </div>
      </div>`
    ]);

    // No Backdrop Close Modal
    this.noBackdropModal = new Modal(this.$el.find('.modal-no-backdrop'), {
      title: 'Modal (No Backdrop Close)',
      className: 'max-w-md'
    }, [
      `<div class="text-gray-600">
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
          <div class="flex items-start">
            <div class="text-2xl mr-3">⚠️</div>
            <div>
              <h4 class="font-semibold text-yellow-800 mb-1">Important Notice</h4>
              <p class="text-sm text-yellow-700">
                This modal can only be closed using the buttons below or the ESC key.
                Clicking the backdrop will not close it.
              </p>
            </div>
          </div>
        </div>
        <p class="mb-4">This is useful for critical actions where you want to ensure the user makes an explicit choice.</p>
        <div class="flex justify-end space-x-3">
          <button class="modal-no-backdrop-cancel px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button class="modal-no-backdrop-confirm px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Confirm
          </button>
        </div>
      </div>`
    ]);

    // Stacked Modals
    this.stackedModal1 = new Modal(this.$el.find('.modal-stacked-1'), {
      title: 'First Modal',
      className: 'max-w-md'
    }, [
      `<div class="text-gray-600">
        <p class="mb-4">This is the first modal. Click the button below to open a second modal on top of this one.</p>
        <p class="mb-6 text-sm text-yellow-700 bg-yellow-50 p-3 rounded">
          Note: Stacked modals require careful z-index management. The second modal should have a higher z-index.
        </p>
        <div class="flex justify-end space-x-3">
          <button class="modal-stacked-1-close px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
            Close
          </button>
          <button class="btn-open-stacked-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Open Second Modal
          </button>
        </div>
      </div>`
    ]);

    this.stackedModal2 = new Modal(this.$el.find('.modal-stacked-2'), {
      title: 'Second Modal',
      className: 'max-w-sm'
    }, [
      `<div class="text-gray-600">
        <p class="mb-6">This is the second modal, displayed on top of the first one.</p>
        <div class="flex justify-end">
          <button class="modal-stacked-2-close px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Close
          </button>
        </div>
      </div>`
    ]);

    // Set higher z-index for second stacked modal
    this.stackedModal2.$backdrop.css('z-index', '60');

    // Set up event listeners
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Basic Modal
    this.$el.find('.btn-open-basic').on('click', () => {
      this.basicModal.open();
    });
    this.$el.find('.modal-basic-close').on('click', () => {
      this.basicModal.close();
    });
    this.$el.find('.modal-basic-ok').on('click', () => {
      this.basicModal.close();
      this.showToast('Action confirmed!', 'success');
    });

    // Confirmation Modal
    this.$el.find('.btn-open-confirm').on('click', () => {
      this.confirmModal.open();
    });
    this.$el.find('.modal-confirm-cancel').on('click', () => {
      this.confirmModal.close();
    });
    this.$el.find('.modal-confirm-delete').on('click', () => {
      this.confirmModal.close();
      this.showToast('Item deleted successfully', 'error');
    });

    // Form Modal
    this.$el.find('.btn-open-form').on('click', () => {
      this.formModal.open();
    });
    this.$el.find('.modal-form-cancel').on('click', () => {
      this.formModal.close();
    });
    this.$el.find('.modal-form-content').on('submit', (e) => {
      e.preventDefault();
      const name = this.$el.find('.modal-form-name').val();
      const email = this.$el.find('.modal-form-email').val();
      const role = this.$el.find('.modal-form-role').val();

      if (name && email && role) {
        this.$el.find('.form-result')
          .removeClass('hidden text-red-600')
          .addClass('text-green-600')
          .text(`User created: ${name} (${email}) - ${role}`);

        setTimeout(() => {
          this.formModal.close();
          this.showToast('User added successfully!', 'success');
          // Reset form
          this.$el.find('.modal-form-name').val('');
          this.$el.find('.modal-form-email').val('');
          this.$el.find('.modal-form-role').val('');
          this.$el.find('.form-result').addClass('hidden');
        }, 1500);
      } else {
        this.$el.find('.form-result')
          .removeClass('hidden text-green-600')
          .addClass('text-red-600')
          .text('Please fill in all fields');
      }
    });

    // Fullscreen Modal
    this.$el.find('.btn-open-fullscreen').on('click', () => {
      this.fullscreenModal.open();
    });
    this.$el.find('.modal-fullscreen-close').on('click', () => {
      this.fullscreenModal.close();
    });

    // Scrollable Modal
    this.$el.find('.btn-open-scrollable').on('click', () => {
      this.scrollableModal.open();
    });
    this.$el.find('.modal-scrollable-decline').on('click', () => {
      this.scrollableModal.close();
      this.showToast('Terms declined', 'warning');
    });
    this.$el.find('.modal-scrollable-accept').on('click', () => {
      this.scrollableModal.close();
      this.showToast('Terms accepted!', 'success');
    });

    // Custom Content Modal
    this.$el.find('.btn-open-custom').on('click', () => {
      this.customModal.open();
    });
    this.$el.find('.modal-custom-close').on('click', () => {
      this.customModal.close();
    });

    // No Backdrop Close Modal
    this.$el.find('.btn-open-no-backdrop').on('click', () => {
      // Override backdrop click behavior
      this.noBackdropModal.$backdrop.off('click');
      this.noBackdropModal.open();
    });
    this.$el.find('.modal-no-backdrop-cancel').on('click', () => {
      this.noBackdropModal.close();
    });
    this.$el.find('.modal-no-backdrop-confirm').on('click', () => {
      this.noBackdropModal.close();
      this.showToast('Confirmed!', 'success');
    });

    // Stacked Modals
    this.$el.find('.btn-open-stacked').on('click', () => {
      this.stackedModal1.open();
    });
    this.$el.find('.modal-stacked-1-close').on('click', () => {
      this.stackedModal1.close();
    });
    this.$el.find('.btn-open-stacked-2').on('click', () => {
      this.stackedModal2.open();
    });
    this.$el.find('.modal-stacked-2-close').on('click', () => {
      this.stackedModal2.close();
    });

    // Size buttons for each modal type
    this.$el.find('.btn-size-sm').on('click', (e) => {
      const modal = $(e.target).data('modal');
      this.openModalWithSize(modal, 'max-w-sm');
    });
    this.$el.find('.btn-size-md').on('click', (e) => {
      const modal = $(e.target).data('modal');
      this.openModalWithSize(modal, 'max-w-md');
    });
    this.$el.find('.btn-size-lg').on('click', (e) => {
      const modal = $(e.target).data('modal');
      this.openModalWithSize(modal, 'max-w-lg');
    });
    this.$el.find('.btn-size-xl').on('click', (e) => {
      const modal = $(e.target).data('modal');
      this.openModalWithSize(modal, 'max-w-xl');
    });
  }

  openModalWithSize(modalType, sizeClass) {
    let modal;
    switch(modalType) {
      case 'basic':
        modal = this.basicModal;
        break;
      case 'confirm':
        modal = this.confirmModal;
        break;
      case 'form':
        modal = this.formModal;
        break;
    }

    if (modal) {
      // Update modal size
      modal.$modal.removeClass('max-w-sm max-w-md max-w-lg max-w-xl max-w-2xl max-w-3xl').addClass(sizeClass);
      modal.open();
    }
  }

  showToast(message, type) {
    // Simple toast notification (could use Toast component instead)
    const toast = $(`
      <div class="fixed top-4 right-4 z-[100] bg-${type === 'success' ? 'green' : type === 'error' ? 'red' : type === 'warning' ? 'yellow' : 'blue'}-600 text-white px-6 py-3 rounded-lg shadow-lg transform translate-x-0 transition-transform duration-300">
        ${message}
      </div>
    `);

    $('body').append(toast);

    setTimeout(() => {
      toast.addClass('translate-x-full');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  build() {
    return `
      <div class="space-y-8">
        <!-- Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Modals Showcase</h2>
          <p class="text-gray-600">Interactive modal dialogs with various sizes, content types, and behaviors</p>
        </div>

        <!-- Basic Modals Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Basic Modals</h3>
          <p class="text-sm text-gray-600 mb-6">Standard modal dialogs with different purposes</p>

          <div class="flex flex-wrap gap-3 mb-6">
            <button class="btn-open-basic px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Open Basic Modal
            </button>
            <button class="btn-open-confirm px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
              Open Confirmation Modal
            </button>
            <button class="btn-open-form px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              Open Form Modal
            </button>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const modal = new Modal($el, {
  title: 'Modal Title',
  className: 'max-w-lg'
}, ['&lt;p&gt;Modal content goes here&lt;/p&gt;']);

modal.open();  // Show modal
modal.close(); // Hide modal</code></pre>
          </div>
        </section>

        <!-- Modal Sizes Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Modal Sizes</h3>
          <p class="text-sm text-gray-600 mb-6">Modals support different width sizes using Tailwind max-width classes</p>

          <div class="space-y-4">
            <div>
              <h4 class="text-sm font-medium text-gray-700 mb-2">Small (max-w-sm)</h4>
              <button class="btn-size-sm px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors" data-modal="basic">
                Open Small Modal
              </button>
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-700 mb-2">Medium (max-w-md)</h4>
              <button class="btn-size-md px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors" data-modal="basic">
                Open Medium Modal
              </button>
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-700 mb-2">Large (max-w-lg)</h4>
              <button class="btn-size-lg px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors" data-modal="basic">
                Open Large Modal
              </button>
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-700 mb-2">Extra Large (max-w-xl)</h4>
              <button class="btn-size-xl px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors" data-modal="basic">
                Open XL Modal
              </button>
            </div>
          </div>
        </section>

        <!-- Special Modals Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Special Modal Types</h3>
          <p class="text-sm text-gray-600 mb-6">Modals with special behaviors and layouts</p>

          <div class="flex flex-wrap gap-3">
            <button class="btn-open-fullscreen px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Open Fullscreen Modal
            </button>
            <button class="btn-open-scrollable px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
              Open Scrollable Modal
            </button>
            <button class="btn-open-custom px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors">
              Open Custom Content Modal
            </button>
            <button class="btn-open-no-backdrop px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors">
              Open No Backdrop Close
            </button>
            <button class="btn-open-stacked px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition-colors">
              Open Stacked Modals
            </button>
          </div>
        </section>

        <!-- Features Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Modal Features</h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div class="flex items-start">
                <div class="text-2xl mr-3">✓</div>
                <div>
                  <h4 class="font-semibold text-blue-900 mb-1">Keyboard Support</h4>
                  <p class="text-sm text-blue-700">Press ESC to close any modal</p>
                </div>
              </div>
            </div>

            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
              <div class="flex items-start">
                <div class="text-2xl mr-3">✓</div>
                <div>
                  <h4 class="font-semibold text-green-900 mb-1">Backdrop Click</h4>
                  <p class="text-sm text-green-700">Click outside modal to close (configurable)</p>
                </div>
              </div>
            </div>

            <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div class="flex items-start">
                <div class="text-2xl mr-3">✓</div>
                <div>
                  <h4 class="font-semibold text-purple-900 mb-1">Smooth Animations</h4>
                  <p class="text-sm text-purple-700">Fade and scale transitions</p>
                </div>
              </div>
            </div>

            <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div class="flex items-start">
                <div class="text-2xl mr-3">✓</div>
                <div>
                  <h4 class="font-semibold text-orange-900 mb-1">Body Scroll Lock</h4>
                  <p class="text-sm text-orange-700">Prevents background scrolling</p>
                </div>
              </div>
            </div>

            <div class="bg-pink-50 border border-pink-200 rounded-lg p-4">
              <div class="flex items-start">
                <div class="text-2xl mr-3">✓</div>
                <div>
                  <h4 class="font-semibold text-pink-900 mb-1">Stackable</h4>
                  <p class="text-sm text-pink-700">Support for multiple modals</p>
                </div>
              </div>
            </div>

            <div class="bg-teal-50 border border-teal-200 rounded-lg p-4">
              <div class="flex items-start">
                <div class="text-2xl mr-3">✓</div>
                <div>
                  <h4 class="font-semibold text-teal-900 mb-1">Flexible Sizing</h4>
                  <p class="text-sm text-teal-700">Configurable width classes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Code Examples Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Advanced Usage</h3>

          <div class="space-y-6">
            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Prevent Backdrop Close:</h4>
              <pre class="text-xs text-gray-600 overflow-x-auto bg-gray-50 p-4 rounded"><code>// Remove backdrop click handler
modal.$backdrop.off('click');
modal.open();</code></pre>
            </div>

            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Form Handling:</h4>
              <pre class="text-xs text-gray-600 overflow-x-auto bg-gray-50 p-4 rounded"><code>const modal = new Modal($el, { title: 'Form' }, [
  \`&lt;form class="my-form"&gt;...&lt;/form&gt;\`
]);

$('.my-form').on('submit', (e) => {
  e.preventDefault();
  // Handle form submission
  modal.close();
});</code></pre>
            </div>

            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Stacked Modals:</h4>
              <pre class="text-xs text-gray-600 overflow-x-auto bg-gray-50 p-4 rounded"><code>// Second modal needs higher z-index
modal2.$backdrop.css('z-index', '60');
modal1.open();
modal2.open(); // Opens on top of modal1</code></pre>
            </div>
          </div>
        </section>

        <!-- Modal container elements (hidden by default) -->
        <div class="modal-basic"></div>
        <div class="modal-confirm"></div>
        <div class="modal-form"></div>
        <div class="modal-fullscreen"></div>
        <div class="modal-scrollable"></div>
        <div class="modal-custom"></div>
        <div class="modal-no-backdrop"></div>
        <div class="modal-stacked-1"></div>
        <div class="modal-stacked-2"></div>
      </div>
    `;
  }

  onMount() {
    // Event listeners are set up in setupEventListeners()
    // which is called from initializeComponents()
  }

  render() {
    // Modals manage their own state internally
  }
}
