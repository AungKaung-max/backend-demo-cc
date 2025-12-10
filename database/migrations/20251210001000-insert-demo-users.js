'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const timestamp = new Date();
    await queryInterface.bulkInsert('users', [
      {
        id: '11111111-2222-3333-4444-555555555555',
        email: 'demo.admin@sevalla.io',
        createdAt: timestamp,
        updatedAt: timestamp
      },
      {
        id: '66666666-7777-8888-9999-000000000000',
        email: 'demo.user@sevalla.io',
        createdAt: timestamp,
        updatedAt: timestamp
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      'users',
      {
        email: ['demo.admin@sevalla.io', 'demo.user@sevalla.io']
      }
    );
  }
};
