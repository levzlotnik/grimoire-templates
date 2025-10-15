import { h } from '../../../lib/cringeact.js';
import { Card } from '../../../components/Card.js';
import { StatCard } from '../../../components/StatCard.js';
import { Grid } from '../../../components/Grid.js';
import { Button } from '../../../components/Button.js';

export function CardsShowcase() {
  return h('div', { class: 'space-y-12' }, [
    // Basic Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'Basic Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Simple cards with title, content, and optional actions.'),

      Grid({ cols: { base: 1, md: 2, lg: 3 }, gap: 6 }, [
        Card({}, [
          h('h3', { class: 'text-lg font-semibold text-gray-900 mb-2' }, 'Basic Card'),
          h('p', { class: 'text-gray-600 mb-4' }, 'This is a basic card with some content and an action button.'),
          Button({ variant: 'primary' }, 'Learn More')
        ]),

        Card({}, [
          h('div', { class: 'h-32 bg-gradient-to-r from-blue-500 to-purple-600 -m-6 mb-4 rounded-t-lg' }),
          h('h3', { class: 'text-lg font-semibold text-gray-900 mb-2' }, 'Card with Image'),
          h('p', { class: 'text-gray-600 mb-4' }, 'This card includes a header image area.'),
          Button({ variant: 'primary' }, 'View Details')
        ]),

        Card({}, [
          h('div', { class: 'flex items-center justify-between mb-4' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Card with Actions'),
            h('div', { class: 'flex items-center space-x-2' }, [
              h('button', { class: 'p-1 text-gray-400 hover:text-red-500 transition-colors' }, '❤'),
              h('button', { class: 'p-1 text-gray-400 hover:text-yellow-500 transition-colors' }, '⭐')
            ])
          ]),
          h('p', { class: 'text-gray-600 mb-4' }, 'This card has icon actions in the header.'),
          h('div', { class: 'flex space-x-2' }, [
            Button({ variant: 'primary', class: 'flex-1' }, 'Primary'),
            Button({ variant: 'secondary', class: 'flex-1' }, 'Secondary')
          ])
        ])
      ])
    ]),

    // Stat Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'Dashboard Stat Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Cards designed for displaying statistics and metrics.'),

      Grid({ cols: { base: 1, md: 2, lg: 4 }, gap: 6 }, [
        StatCard({
          label: 'Total Revenue',
          value: '$45,231',
          change: '+12.5%',
          changeType: 'positive',
          icon: '💰'
        }),

        StatCard({
          label: 'Active Users',
          value: '2,345',
          change: '+5.2%',
          changeType: 'positive',
          icon: '👥'
        }),

        StatCard({
          label: 'Conversion Rate',
          value: '3.24%',
          change: '-0.8%',
          changeType: 'negative',
          icon: '📊'
        }),

        StatCard({
          label: 'Avg. Order Value',
          value: '$127',
          change: '+2.1%',
          changeType: 'positive',
          icon: '🛒'
        })
      ])
    ]),

    // Product Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'Product Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Cards for displaying products with images and pricing.'),

      Grid({ cols: { base: 1, md: 2, lg: 3 }, gap: 6 }, [
        Card({ class: 'group cursor-pointer hover:shadow-lg transition-shadow' }, [
          h('img', {
            src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
            alt: 'Wireless Headphones',
            class: 'w-full h-48 object-cover rounded-lg mb-4 -mt-6 -mx-6 group-hover:opacity-90 transition-opacity'
          }),
          h('div', { class: 'flex items-start justify-between mb-2' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Wireless Headphones'),
            h('span', { class: 'text-sm text-gray-500' }, '⭐ 4.8')
          ]),
          h('p', { class: 'text-gray-600 text-sm mb-4' }, 'Premium noise-cancelling headphones with 30-hour battery life.'),
          h('div', { class: 'flex items-center justify-between' }, [
            h('span', { class: 'text-2xl font-bold text-gray-900' }, '$299'),
            Button({ variant: 'primary', size: 'sm' }, 'Add to Cart')
          ])
        ]),

        Card({ class: 'group cursor-pointer hover:shadow-lg transition-shadow' }, [
          h('img', {
            src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
            alt: 'Smart Watch',
            class: 'w-full h-48 object-cover rounded-lg mb-4 -mt-6 -mx-6 group-hover:opacity-90 transition-opacity'
          }),
          h('div', { class: 'flex items-start justify-between mb-2' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Smart Watch'),
            h('span', { class: 'text-sm text-gray-500' }, '⭐ 4.6')
          ]),
          h('p', { class: 'text-gray-600 text-sm mb-4' }, 'Track your fitness and stay connected with notifications.'),
          h('div', { class: 'flex items-center justify-between' }, [
            h('span', { class: 'text-2xl font-bold text-gray-900' }, '$399'),
            Button({ variant: 'primary', size: 'sm' }, 'Add to Cart')
          ])
        ]),

        Card({ class: 'group cursor-pointer hover:shadow-lg transition-shadow' }, [
          h('img', {
            src: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
            alt: 'Designer Sunglasses',
            class: 'w-full h-48 object-cover rounded-lg mb-4 -mt-6 -mx-6 group-hover:opacity-90 transition-opacity'
          }),
          h('div', { class: 'flex items-start justify-between mb-2' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Designer Sunglasses'),
            h('span', { class: 'text-sm text-gray-500' }, '⭐ 4.9')
          ]),
          h('p', { class: 'text-gray-600 text-sm mb-4' }, 'Stylish sunglasses with UV protection and polarized lenses.'),
          h('div', { class: 'flex items-center justify-between' }, [
            h('span', { class: 'text-2xl font-bold text-gray-900' }, '$149'),
            Button({ variant: 'primary', size: 'sm' }, 'Add to Cart')
          ])
        ])
      ])
    ]),

    // User Profile Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'User Profile Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Cards for displaying user information and profiles.'),

      Grid({ cols: { base: 1, md: 2, lg: 3 }, gap: 6 }, [
        Card({ class: 'text-center' }, [
          h('div', { class: 'w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold' }, 'JD'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-1' }, 'Jane Doe'),
          h('p', { class: 'text-gray-600 text-sm mb-4' }, 'Senior Product Designer'),
          h('div', { class: 'flex justify-center space-x-4 mb-4 text-sm text-gray-600' }, [
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '1.2k'),
              h('div', {}, 'Followers')
            ]),
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '847'),
              h('div', {}, 'Following')
            ]),
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '42'),
              h('div', {}, 'Posts')
            ])
          ]),
          h('div', { class: 'flex space-x-2' }, [
            Button({ variant: 'primary', class: 'flex-1' }, 'Follow'),
            Button({ variant: 'secondary', class: 'flex-1' }, 'Message')
          ])
        ]),

        Card({ class: 'text-center' }, [
          h('div', { class: 'w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold' }, 'AS'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-1' }, 'Alex Smith'),
          h('p', { class: 'text-gray-600 text-sm mb-4' }, 'Full Stack Developer'),
          h('div', { class: 'flex justify-center space-x-4 mb-4 text-sm text-gray-600' }, [
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '856'),
              h('div', {}, 'Followers')
            ]),
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '923'),
              h('div', {}, 'Following')
            ]),
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '67'),
              h('div', {}, 'Posts')
            ])
          ]),
          h('div', { class: 'flex space-x-2' }, [
            Button({ variant: 'primary', class: 'flex-1' }, 'Follow'),
            Button({ variant: 'secondary', class: 'flex-1' }, 'Message')
          ])
        ]),

        Card({ class: 'text-center' }, [
          h('div', { class: 'w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-3xl font-bold' }, 'MJ'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-1' }, 'Maria Johnson'),
          h('p', { class: 'text-gray-600 text-sm mb-4' }, 'Marketing Manager'),
          h('div', { class: 'flex justify-center space-x-4 mb-4 text-sm text-gray-600' }, [
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '2.3k'),
              h('div', {}, 'Followers')
            ]),
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '654'),
              h('div', {}, 'Following')
            ]),
            h('div', { class: 'text-center' }, [
              h('div', { class: 'font-bold text-gray-900' }, '89'),
              h('div', {}, 'Posts')
            ])
          ]),
          h('div', { class: 'flex space-x-2' }, [
            Button({ variant: 'primary', class: 'flex-1' }, 'Follow'),
            Button({ variant: 'secondary', class: 'flex-1' }, 'Message')
          ])
        ])
      ])
    ]),

    // Pricing Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'Pricing Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Pricing tiers with features and call-to-action buttons.'),

      Grid({ cols: { base: 1, md: 3 }, gap: 6 }, [
        Card({}, [
          h('div', { class: 'text-center' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Basic'),
            h('div', { class: 'mt-4 mb-6' }, [
              h('span', { class: 'text-4xl font-bold text-gray-900' }, '$9'),
              h('span', { class: 'text-gray-600' }, '/month')
            ])
          ]),
          h('ul', { class: 'space-y-3 mb-6' }, [
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, '5 Projects')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, '10GB Storage')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, 'Email Support')
            ]),
            h('li', { class: 'flex items-center text-gray-400' }, [
              h('span', { class: 'mr-2' }, '×'),
              h('span', {}, 'Priority Support')
            ])
          ]),
          Button({ variant: 'secondary', class: 'w-full' }, 'Choose Plan')
        ]),

        Card({ class: 'border-2 border-blue-500 relative' }, [
          h('div', { class: 'absolute -top-3 left-1/2 transform -translate-x-1/2' }, [
            h('span', { class: 'bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium' }, 'Popular')
          ]),
          h('div', { class: 'text-center' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Pro'),
            h('div', { class: 'mt-4 mb-6' }, [
              h('span', { class: 'text-4xl font-bold text-gray-900' }, '$29'),
              h('span', { class: 'text-gray-600' }, '/month')
            ])
          ]),
          h('ul', { class: 'space-y-3 mb-6' }, [
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, '25 Projects')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, '100GB Storage')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, 'Priority Support')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, 'Advanced Analytics')
            ])
          ]),
          Button({ variant: 'primary', class: 'w-full' }, 'Choose Plan')
        ]),

        Card({}, [
          h('div', { class: 'text-center' }, [
            h('h3', { class: 'text-lg font-semibold text-gray-900' }, 'Enterprise'),
            h('div', { class: 'mt-4 mb-6' }, [
              h('span', { class: 'text-4xl font-bold text-gray-900' }, '$99'),
              h('span', { class: 'text-gray-600' }, '/month')
            ])
          ]),
          h('ul', { class: 'space-y-3 mb-6' }, [
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, 'Unlimited Projects')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, '1TB Storage')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, '24/7 Support')
            ]),
            h('li', { class: 'flex items-center' }, [
              h('span', { class: 'text-green-500 mr-2' }, '✓'),
              h('span', { class: 'text-gray-600' }, 'Custom Integrations')
            ])
          ]),
          Button({ variant: 'secondary', class: 'w-full' }, 'Contact Sales')
        ])
      ])
    ]),

    // Feature Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'Feature Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Cards showcasing product features and benefits.'),

      Grid({ cols: { base: 1, md: 2 }, gap: 6 }, [
        Card({ class: 'hover:shadow-lg transition-shadow cursor-pointer' }, [
          h('div', { class: 'w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl mb-4' }, '🚀'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-2' }, 'Lightning Fast'),
          h('p', { class: 'text-gray-600' }, 'Built with performance in mind. Experience blazing fast load times and smooth interactions.')
        ]),

        Card({ class: 'hover:shadow-lg transition-shadow cursor-pointer' }, [
          h('div', { class: 'w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl mb-4' }, '🔒'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-2' }, 'Secure by Default'),
          h('p', { class: 'text-gray-600' }, 'Enterprise-grade security with end-to-end encryption and regular security audits.')
        ]),

        Card({ class: 'hover:shadow-lg transition-shadow cursor-pointer' }, [
          h('div', { class: 'w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl mb-4' }, '🎨'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-2' }, 'Beautifully Designed'),
          h('p', { class: 'text-gray-600' }, 'Pixel-perfect design with attention to every detail. Works seamlessly across all devices.')
        ]),

        Card({ class: 'hover:shadow-lg transition-shadow cursor-pointer' }, [
          h('div', { class: 'w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl mb-4' }, '⚡'),
          h('h3', { class: 'text-xl font-semibold text-gray-900 mb-2' }, 'Easy to Use'),
          h('p', { class: 'text-gray-600' }, 'Intuitive interface that anyone can use. No technical knowledge required to get started.')
        ])
      ])
    ]),

    // Clickable Cards Section
    h('div', {}, [
      h('h2', { class: 'text-2xl font-bold text-gray-900 mb-2' }, 'Interactive Cards'),
      h('p', { class: 'text-gray-600 mb-6' }, 'Cards with hover effects and click interactions.'),

      Grid({ cols: { base: 1, md: 3 }, gap: 6 }, [
        Card({
          class: 'cursor-pointer transform hover:scale-105 transition-transform hover:shadow-xl',
          onclick: () => alert('Card 1 clicked!')
        }, [
          h('div', { class: 'w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg mb-4' }),
          h('h3', { class: 'text-lg font-semibold text-gray-900 mb-2' }, 'Hover to Scale'),
          h('p', { class: 'text-gray-600' }, 'This card scales up on hover and is clickable.')
        ]),

        Card({
          class: 'cursor-pointer hover:bg-gray-50 transition-colors',
          onclick: () => alert('Card 2 clicked!')
        }, [
          h('div', { class: 'w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg mb-4' }),
          h('h3', { class: 'text-lg font-semibold text-gray-900 mb-2' }, 'Hover to Highlight'),
          h('p', { class: 'text-gray-600' }, 'This card changes background on hover.')
        ]),

        Card({
          class: 'cursor-pointer hover:border-blue-500 transition-colors',
          onclick: () => alert('Card 3 clicked!')
        }, [
          h('div', { class: 'w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg mb-4' }),
          h('h3', { class: 'text-lg font-semibold text-gray-900 mb-2' }, 'Hover for Border'),
          h('p', { class: 'text-gray-600' }, 'This card changes border color on hover.')
        ])
      ])
    ])
  ]);
}
