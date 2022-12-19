import React from 'react';
import { Label, Table } from 'semantic-ui-react';
import { parseCookies } from 'nookies';
import { epochToHuman } from '../../utils/dates';
import baseUrl from '../../utils/baseUrl';
import centsToDollars from '../../utils/cents-to-dollars';
import axios from 'axios';
import { render } from 'react-dom';
import Section from 'components/dashboard/section';

function isEmpty(obj) {
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) return false;
  }
  return true;
}

class InvoiceList extends React.Component {
  render() {
    if (isEmpty(this.props.invoices)) {
      var invoices = [];
    } else {
      var invoices = this.props.invoices;
    }
    return (
      <>
        <div className='w-full mb-2 mt-2 lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4'>
          <Section description={<span className='text-lg'>Invoices</span>}>
            <div className='flex flex-col w-full'>
              <div className='overflow-x-hidden'>
                <table className='w-full text-left table-auto'>
                  <thead>
                    <tr>
                      <th className='px-3 py-2 text-xs font-medium tracking-wider uppercase border-b border-gray-100 dark:border-gray-800 leading-4'>
                        Status
                      </th>
                      <th className='px-3 py-2 text-xs font-medium tracking-wider uppercase border-b border-gray-100 dark:border-gray-800 leading-4'>
                        Date
                      </th>
                      <th className='px-3 py-2 text-xs font-medium tracking-wider uppercase border-b border-gray-100 dark:border-gray-800 leading-4'>
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map(({ _id, paid, created, total }) => (
                      <tr key={_id}>
                        <td className='text-white px-3 py-2 border-b border-gray-100 dark:border-gray-800 whitespace-nowrap'>
                          {paid ? (
                            <label className='rtpFont p-2 rounded bg-green-500'>
                              Paid
                            </label>
                          ) : (
                            <label className='p-2 rounded bg-red-500'>
                              Due
                            </label>
                          )}
                        </td>
                        <td className='px-3 py-2 border-b border-gray-100 dark:border-gray-800 whitespace-nowrap'>
                          <span>{epochToHuman(created)}</span>
                        </td>

                        <td className='px-3 py-2 border-b border-gray-100 dark:border-gray-800 whitespace-nowrap'>
                          {centsToDollars(total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>
        </div>

        {/* <Table celled>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell>Status</Table.HeaderCell>
              <Table.HeaderCell>Date</Table.HeaderCell>
              <Table.HeaderCell>Amount</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {invoices.map(({ _id, paid, created, total }) => {
              return (
                <Table.Row key={_id}>
                  <Table.Cell>
                    {paid ? (
                      <Label color='green'>Paid</Label>
                    ) : (
                      <Label color='red'>Due</Label>
                    )}
                  </Table.Cell>
                  <Table.Cell>{epochToHuman(created)}</Table.Cell>
                  <Table.Cell>{centsToDollars(total)}</Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table> */}
      </>
    );
  }
}

export default InvoiceList;
