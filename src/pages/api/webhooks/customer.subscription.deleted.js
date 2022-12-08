/* eslint-disable no-console, consistent-return */

import Customer from '../../../models/Customer'
import User from '../../../models/User'
var SibApiV3Sdk = require('sib-api-v3-sdk');

var defaultClient = SibApiV3Sdk.ApiClient.instance;
var apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = "REMOVED_SENDINBLUE_KEY899088bb3344e07604cc8028796fcea224031985da7ccd3e84d2e2f7761014cb-L5cPz7pOtm1qUvXd"


const customerSubscriptionDeleted = async (webhook) => {
  try {
    const customer = await Customer.findOne({ customerId: webhook.data.object.customer })
    if (customer) {
      let userId = customer.userId
      let customerId = customer._id
      if (webhook.data.object.status == 'canceled'){
        let thisUser = await User.findOneAndUpdate({_id: userId}, {
          $set: {
            roles: [ 'user' ],
          },
        })
        var apiInstance = new SibApiV3Sdk.ContactsApi();

        var email = thisUser.email; // String | Email (urlencoded) of the contact
        var updateContact = new SibApiV3Sdk.UpdateContact();
        
        updateContact = {
          attributes: {
            ROLE: 2,
          }
        } // UpdateContact | Values to update a contact
        
        apiInstance.updateContact(email, updateContact).then(function() {
          console.log('API called successfully.');
        }, function(error) {
          console.error(error);
        });
      }
      await Customer.findOneAndUpdate({_id: customerId}, {
        $set: {
          'subscription.id': '',
          'subscription.plan': '',
          'subscription.current_period_end': '',
          'subscription.status': 'none',
        },
      })
    }
  } catch (exception) {
    console.warn(`[customerSubscriptionDeleted] ${exception}`)
  }
}

export default customerSubscriptionDeleted
