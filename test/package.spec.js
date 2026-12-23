import { expect } from 'chai'

import pkg from '../package.json'
import lock from '../package-lock.json'

describe('package.json', () => {
  it('does not ship react or react-dom as runtime dependencies', () => {
    expect(pkg.dependencies).not.to.have.any.keys('react', 'react-dom')
  })

  it('does not ship react-admin as a runtime dependency', () => {
    expect(pkg.dependencies).not.to.have.property('react-admin')
  })

  it('takes react-admin from the host application as a peer dependency', () => {
    expect(pkg.peerDependencies).to.deep.equal({
      'react-admin': '^2.9.1 || ^3.0.0'
    })
  })

  it('has the same version in package.json and package-lock.json', () => {
    expect(lock.version).to.equal(pkg.version)
  })
})
