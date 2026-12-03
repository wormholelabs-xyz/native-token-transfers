// Recorded on a local Canton 3.7.3 sandbox (dpm sandbox) with the NTT flow service
// (canton/disclosure/service) and the core disclosure service (guardiand canton-disclosure-service)
// in front of it: the setup of __tests__/integration/daml (SdkSetup:sdkSetup), then the integration
// test (__tests__/integration/sandbox.test.ts) with CANTON_NTT_FIXTURE_OUT set. Party ids and
// contract ids are from that sandbox only.
// Regenerate with writeSandboxFixtures.ts; do not edit by hand.
export const SANDBOX = {
  setup: {
    owned: {
      admin:
        "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      instrumentAdmin:
        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      managerAddress:
        "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s2",
      reserveCustodian:
        "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      transceiverAddress:
        "4efd0db07bf8047eaa039ae1c76602e6dec199f70a3911a08c991f4985dc9d94",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
    burning: {
      admin:
        "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      instrumentAdmin:
        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      managerAddress:
        "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
      reserveCustodian:
        "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      transceiverAddress:
        "81d2cb95254846771fd9598c123af4aca2e7676f039afdfb4976133512554a89",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      instrumentAdmin:
        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      managerAddress:
        "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s2",
      reserveCustodian:
        "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      transceiverAddress:
        "047cb11f13d67e177035b751ed6232d67c0c2e6b7b460eeec5d647a733e21391",
    },
    nttCustody:
      "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
    user: "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
    other:
      "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
        contractId:
          "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          id: "sdk-lock-s2",
        },
        reserveCustodian:
          "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
      {
        managerAddress:
          "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
        contractId:
          "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          id: "sdk-owned-s2",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
      {
        managerAddress:
          "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
        contractId:
          "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
        },
        reserveCustodian:
          "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
    ],
  },
  burnTransfer: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              transceiverEmitterCid:
                "007347cbf2dc261d52308ced5a04bf62e90032eff0d9e6c006dd90208e815163deca12122028c5bc8ff53326ac3fdc61df5101d869a7c3f0e09bd9d1275786b79748457597",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "570349913",
              consistencyLevel: "0",
              inputHoldingCids: [
                "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-send-62577ee51d8efda42370edb1dc6d2dbd97758ea1bec7a274044f7af28d381241",
      actAs: [
        "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          createdEventBlob:
            "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "007347cbf2dc261d52308ced5a04bf62e90032eff0d9e6c006dd90208e815163deca12122028c5bc8ff53326ac3fdc61df5101d869a7c3f0e09bd9d1275786b79748457597",
          createdEventBlob:
            "CgMyLjESngUKRQBzR8vy3CYdUjCM7VoEv2LpADLv8NnmwAbdkCCOgVFj3soSEiAoxbyP9TMmrD/cYd9RAdhpp8Pw4JvZ0SdXhreXSEV1lxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODFkMmNiOTUyNTQ4NDY3NzFmZDk1OThjMTIzYWY0YWNhMmU3Njc2ZjAzOWFmZGZiNDk3NjEzMzUxMjU1NGE4OQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjmns4tuwWEGAEIqCiYKJAgBEiBFsuLqbcoEeKBNpnx5vj5nOTfiGcjnlHy5i/mNfKzogBAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          createdEventBlob:
            "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
            admin:
              "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "007347cbf2dc261d52308ced5a04bf62e90032eff0d9e6c006dd90208e815163deca12122028c5bc8ff53326ac3fdc61df5101d869a7c3f0e09bd9d1275786b79748457597",
          createdEventBlob:
            "CgMyLjESngUKRQBzR8vy3CYdUjCM7VoEv2LpADLv8NnmwAbdkCCOgVFj3soSEiAoxbyP9TMmrD/cYd9RAdhpp8Pw4JvZ0SdXhreXSEV1lxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODFkMmNiOTUyNTQ4NDY3NzFmZDk1OThjMTIzYWY0YWNhMmU3Njc2ZjAzOWFmZGZiNDk3NjEzMzUxMjU1NGE4OQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjmns4tuwWEGAEIqCiYKJAgBEiBFsuLqbcoEeKBNpnx5vj5nOTfiGcjnlHy5i/mNfKzogBAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "81d2cb95254846771fd9598c123af4aca2e7676f039afdfb4976133512554a89",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 488,
              nodeId: 1,
              contractId:
                "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "sdk-lock-s2",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:27:56.442160Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIgQUSBF+yRjg=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 491,
              nodeId: 9,
              contractId:
                "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "2.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                    },
                    amount: "2.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:28:02.433346Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIiQUSBF+yRjg=",
      },
    ],
    transaction: {
      updateId:
        "12202fe5d31ab17c6e81f5f3607dbcef91a56cead6e98ad386bfca0a645e33783b30",
      commandId:
        "ntt-private-send-62577ee51d8efda42370edb1dc6d2dbd97758ea1bec7a274044f7af28d381241",
      workflowId: "",
      effectiveAt: "2026-12-03T21:28:08.443472Z",
      events: [
        {
          ExercisedEvent: {
            offset: 495,
            nodeId: 0,
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              transceiverEmitterCid:
                "007347cbf2dc261d52308ced5a04bf62e90032eff0d9e6c006dd90208e815163deca12122028c5bc8ff53326ac3fdc61df5101d869a7c3f0e09bd9d1275786b79748457597",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "570349913",
              consistencyLevel: "0",
              inputHoldingCids: [
                "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              emitterId: "0",
              sequence: "2",
              nonce: "570349913",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004f994e5454080000000005f5e100afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df400000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 495,
            nodeId: 3,
            contractId:
              "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
              },
              inputHoldingCids: [
                "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "00e5bf1b0230ed4a2abef534e5a43313b7444a0c96c1b03d486c007ebab36f9473ca121220ed66729b07b996f67c19345d6123af4d6734fa383ac35510cce47e9ee368625a",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 495,
            nodeId: 5,
            contractId:
              "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 5,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: true,
          },
        },
        {
          CreatedEvent: {
            offset: 495,
            nodeId: 6,
            contractId:
              "00e5bf1b0230ed4a2abef534e5a43313b7444a0c96c1b03d486c007ebab36f9473ca121220ed66729b07b996f67c19345d6123af4d6734fa383ac35510cce47e9ee368625a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
              },
              owner:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:08.443472Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 495,
            nodeId: 7,
            contractId:
              "007347cbf2dc261d52308ced5a04bf62e90032eff0d9e6c006dd90208e815163deca12122028c5bc8ff53326ac3fdc61df5101d869a7c3f0e09bd9d1275786b79748457597",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "570349913",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004f994e5454080000000005f5e100afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df400000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              payer:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                owner:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                emitterId: "0",
                sequence: "2",
                nonce: "570349913",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004f994e5454080000000005f5e100afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df400000000000000000000000000000000000000000000000000000000000000aa00020000",
                },
              },
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 495,
            nodeId: 8,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 495,
            nodeId: 9,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 495,
            nodeId: 10,
            contractId:
              "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "81d2cb95254846771fd9598c123af4aca2e7676f039afdfb4976133512554a89",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:08.443472Z",
            packageName: "wormhole-core",
            representativePackageId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee",
            acsDelta: false,
          },
        },
      ],
      offset: 495,
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      traceContext: {
        traceparent: "00-9f3df32f7651cb11952585eee984dc13-e45bbc922cd39a6d-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T21:28:08.455084Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
  },
  lockTransfer: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              transceiverEmitterCid:
                "00109e73a060f67de8f8bfbc91ff3095c69a1bf9f86486427889c00f451fac98adca121220656d4d0005079483435202124f3d914371028f5b3775a0d821cacd68ee504f57",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              ledgerCid:
                "007fb5ca680dc2b87482d121a093739f71338f82db3a2bd2b5f6e545bfbbaff4daca12122032069cd5ec87a8aabd393ca9d572e7aa107fa87aa7f56ab621d49e6439e191c3",
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "15000000000",
              nonce: "7",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "005af77535c6af32e016fc867379994b2b6fc0969ecfe3d3740830a764e344b339ca1212206729fe1fd96aac79352f37f99f5f7f8e59fe1833d9816cfa50d6aff2f088f06e",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-send-a273bac619732bf8a80672d9d17109d5687b52b1c6935119a7bba3e5b1acb2aa",
      actAs: [
        "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          createdEventBlob:
            "CgMyLjES0wwKRQA6+CmB6JnVpHgrIDKA0xQiZbwCE1vA3yXFD342fvenAsoSEiCVBR1NOrYK++fZ/qtqI71HrH0B36ksBqhE4nmKlmrpxRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkBjNmE5MGQ4YWEyNDNiYWRkZTU0ODZiYmVjNmViMjQ3YjdlNTFjNDEyNDNjODgzZDM4Yjk2NGJhMjA3MTQ4Njc3CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMAoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgHt/N/XXRm2SpPX/zyzOVzYXKysHUiq+llMqGQpAkXX8QHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "00109e73a060f67de8f8bfbc91ff3095c69a1bf9f86486427889c00f451fac98adca121220656d4d0005079483435202124f3d914371028f5b3775a0d821cacd68ee504f57",
          createdEventBlob:
            "CgMyLjESngUKRQAQnnOgYPZ96Pi/vJH/MJXGmhv5+GSGQniJwA9FH6yYrcoSEiBlbU0ABQeUg0NSAhJPPZFDcQKPWzd1oNghys1o7lBPVxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDQ3Y2IxMWYxM2Q2N2UxNzcwMzViNzUxZWQ2MjMyZDY3YzBjMmU2YjdiNDYwZWVlYzVkNjQ3YTczM2UyMTM5MQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjlhmqRuwWEGAEIqCiYKJAgBEiCJNmyLlOpoKakngkUT1NQ+NG4kKwJ1hUwfp/Hs6PzDHRAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "007fb5ca680dc2b87482d121a093739f71338f82db3a2bd2b5f6e545bfbbaff4daca12122032069cd5ec87a8aabd393ca9d572e7aa107fa87aa7f56ab621d49e6439e191c3",
          createdEventBlob:
            "CgMyLjESqAUKRQB/tcpoDcK4dILRIaCTc59xM4+C2zor0rX25UW/u6/02soSEiAyBpzV7Ieoqr05PKnVcueqEH+oeqf1arYh1J5kOeGRwxIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgRO2nivOGV3uWJBWnFQvEHqoc/QWqv2YKk0B7AHxStG8QHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "005af77535c6af32e016fc867379994b2b6fc0969ecfe3d3740830a764e344b339ca1212206729fe1fd96aac79352f37f99f5f7f8e59fe1833d9816cfa50d6aff2f088f06e",
          createdEventBlob:
            "CgMyLjESvQUKRQBa93U1xq8y4Bb8hnN5mUsrb8CWns/j03QIMKdk40SzOcoSEiBnKf4f2WqseTUvN/mfX3+OWf4YM9mBbPpQ1q/y8IjwbhINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59CPHbsFhBgBCKgomCiQIARIgIUyNguQhaMY3RqL5ZZtjvirbfwSknHgGyQZuDokXOSIQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          createdEventBlob:
            "CgMyLjES0wwKRQA6+CmB6JnVpHgrIDKA0xQiZbwCE1vA3yXFD342fvenAsoSEiCVBR1NOrYK++fZ/qtqI71HrH0B36ksBqhE4nmKlmrpxRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkBjNmE5MGQ4YWEyNDNiYWRkZTU0ODZiYmVjNmViMjQ3YjdlNTFjNDEyNDNjODgzZDM4Yjk2NGJhMjA3MTQ4Njc3CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMAoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgHt/N/XXRm2SpPX/zyzOVzYXKysHUiq+llMqGQpAkXX8QHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-lock-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "c6a90d8aa243badde5486bbec6eb247b7e51c41243c883d38b964ba207148677",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "00109e73a060f67de8f8bfbc91ff3095c69a1bf9f86486427889c00f451fac98adca121220656d4d0005079483435202124f3d914371028f5b3775a0d821cacd68ee504f57",
          createdEventBlob:
            "CgMyLjESngUKRQAQnnOgYPZ96Pi/vJH/MJXGmhv5+GSGQniJwA9FH6yYrcoSEiBlbU0ABQeUg0NSAhJPPZFDcQKPWzd1oNghys1o7lBPVxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDQ3Y2IxMWYxM2Q2N2UxNzcwMzViNzUxZWQ2MjMyZDY3YzBjMmU2YjdiNDYwZWVlYzVkNjQ3YTczM2UyMTM5MQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjlhmqRuwWEGAEIqCiYKJAgBEiCJNmyLlOpoKakngkUT1NQ+NG4kKwJ1hUwfp/Hs6PzDHRAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "047cb11f13d67e177035b751ed6232d67c0c2e6b7b460eeec5d647a733e21391",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "007fb5ca680dc2b87482d121a093739f71338f82db3a2bd2b5f6e545bfbbaff4daca12122032069cd5ec87a8aabd393ca9d572e7aa107fa87aa7f56ab621d49e6439e191c3",
          createdEventBlob:
            "CgMyLjESqAUKRQB/tcpoDcK4dILRIaCTc59xM4+C2zor0rX25UW/u6/02soSEiAyBpzV7Ieoqr05PKnVcueqEH+oeqf1arYh1J5kOeGRwxIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgRO2nivOGV3uWJBWnFQvEHqoc/QWqv2YKk0B7AHxStG8QHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "005af77535c6af32e016fc867379994b2b6fc0969ecfe3d3740830a764e344b339ca1212206729fe1fd96aac79352f37f99f5f7f8e59fe1833d9816cfa50d6aff2f088f06e",
          createdEventBlob:
            "CgMyLjESvQUKRQBa93U1xq8y4Bb8hnN5mUsrb8CWns/j03QIMKdk40SzOcoSEiBnKf4f2WqseTUvN/mfX3+OWf4YM9mBbPpQ1q/y8IjwbhINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59CPHbsFhBgBCKgomCiQIARIgIUyNguQhaMY3RqL5ZZtjvirbfwSknHgGyQZuDokXOSIQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            owner:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-lock-s2",
            },
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 488,
              nodeId: 1,
              contractId:
                "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "sdk-lock-s2",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:27:56.442160Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIgQUSBEsgEL8=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 495,
              nodeId: 6,
              contractId:
                "00e5bf1b0230ed4a2abef534e5a43313b7444a0c96c1b03d486c007ebab36f9473ca121220ed66729b07b996f67c19345d6123af4d6734fa383ac35510cce47e9ee368625a",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "1.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:28:08.443472Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIjQUSBEsgEL8=",
      },
    ],
    transaction: {
      updateId:
        "1220512ed5f7b6d266af03960127210747e65e9fc261f1dab56b94ac215744656e0f",
      commandId:
        "ntt-private-send-a273bac619732bf8a80672d9d17109d5687b52b1c6935119a7bba3e5b1acb2aa",
      workflowId: "",
      effectiveAt: "2026-12-03T21:28:08.861961Z",
      events: [
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 0,
            contractId:
              "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              transceiverEmitterCid:
                "00109e73a060f67de8f8bfbc91ff3095c69a1bf9f86486427889c00f451fac98adca121220656d4d0005079483435202124f3d914371028f5b3775a0d821cacd68ee504f57",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              ledgerCid:
                "007fb5ca680dc2b87482d121a093739f71338f82db3a2bd2b5f6e545bfbbaff4daca12122032069cd5ec87a8aabd393ca9d572e7aa107fa87aa7f56ab621d49e6439e191c3",
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "15000000000",
              nonce: "7",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "005af77535c6af32e016fc867379994b2b6fc0969ecfe3d3740830a764e344b339ca1212206729fe1fd96aac79352f37f99f5f7f8e59fe1833d9816cfa50d6aff2f088f06e",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1009b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004f994e5454080000000008f0d180c6a90d8aa243badde5486bbec6eb247b7e51c41243c883d38b964ba20714867700000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 4,
            contractId:
              "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              transfer: {
                sender:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                receiver:
                  "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-lock-s2",
                },
                requestedAt: "2026-12-03T21:28:08.861961Z",
                executeBefore: "2026-12-04T21:28:08.861961Z",
                inputHoldingCids: [
                  "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
                ],
                meta: {
                  values: {},
                },
              },
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "005af77535c6af32e016fc867379994b2b6fc0969ecfe3d3740830a764e344b339ca1212206729fe1fd96aac79352f37f99f5f7f8e59fe1833d9816cfa50d6aff2f088f06e",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
                  ],
                },
              },
              senderChangeCids: [
                "0046fcb6998d3790162fa55488dea833b9033b0668a92fae43125c3b9c90edcfbcca121220ac58863664b6baef951ce2d0166cf890a8742aea2f9ec08dd014bd0389ce615b",
              ],
              meta: {
                values: {},
              },
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 6,
            contractId:
              "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: true,
          },
        },
        {
          CreatedEvent: {
            offset: 498,
            nodeId: 7,
            contractId:
              "0046fcb6998d3790162fa55488dea833b9033b0668a92fae43125c3b9c90edcfbcca121220ac58863664b6baef951ce2d0166cf890a8742aea2f9ec08dd014bd0389ce615b",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:08.861961Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 8,
            contractId:
              "005af77535c6af32e016fc867379994b2b6fc0969ecfe3d3740830a764e344b339ca1212206729fe1fd96aac79352f37f99f5f7f8e59fe1833d9816cfa50d6aff2f088f06e",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "sdk-lock-s2",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 498,
            nodeId: 9,
            contractId:
              "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:08.861961Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 11,
            contractId:
              "007fb5ca680dc2b87482d121a093739f71338f82db3a2bd2b5f6e545bfbbaff4daca12122032069cd5ec87a8aabd393ca9d572e7aa107fa87aa7f56ab621d49e6439e191c3",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 498,
            nodeId: 12,
            contractId:
              "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:08.861961Z",
            packageName: "ntt",
            representativePackageId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 13,
            contractId:
              "00109e73a060f67de8f8bfbc91ff3095c69a1bf9f86486427889c00f451fac98adca121220656d4d0005079483435202124f3d914371028f5b3775a0d821cacd68ee504f57",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1009b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004f994e5454080000000008f0d180c6a90d8aa243badde5486bbec6eb247b7e51c41243c883d38b964ba20714867700000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              payer:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "0065a7ebe210be25d0a2c5555ed9df13e3f008526f5b0c15b82df3c3a875c75f54ca1212208fffe1b05a0b9c834b872ad7753f16163abb20c672d234d94ef0b14de34139cb",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                owner:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff1009b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004f994e5454080000000008f0d180c6a90d8aa243badde5486bbec6eb247b7e51c41243c883d38b964ba20714867700000000000000000000000000000000000000000000000000000000000000aa00020000",
                },
              },
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 14,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 498,
            nodeId: 15,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 498,
            nodeId: 16,
            contractId:
              "0065a7ebe210be25d0a2c5555ed9df13e3f008526f5b0c15b82df3c3a875c75f54ca1212208fffe1b05a0b9c834b872ad7753f16163abb20c672d234d94ef0b14de34139cb",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "047cb11f13d67e177035b751ed6232d67c0c2e6b7b460eeec5d647a733e21391",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:08.861961Z",
            packageName: "wormhole-core",
            representativePackageId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee",
            acsDelta: false,
          },
        },
      ],
      offset: 498,
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      traceContext: {
        traceparent: "00-4d5d228f3d7b079bf766cc4a5b3360e1-e4049a9f08f1f57f-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T21:28:08.874597Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
  },
  mint: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              replayNodeCid:
                "002d21eded18e6341741802ccc4906153b534c78687e06d09ccad24babd16d2c99ca1212200620a83f6153aed2831631311c7775776d31031d9b3f45ca6b14d9e39db2b645",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100e31de1be6fddbbcfc5e6cd7c73b73f31847b2d426f88e393cd5dcdf1de9e6647708e6ee333dfbb962f6b0093723f70dafd2e1ce837154651afb80a90b55ca2f9006b11dee2000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f322b54c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c16f322b5400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              depositPreapprovalCid:
                "00e4553eb96e538808ae36c3dca734126bf009f8d62cc88310703319522b1c311aca121220ecbc3f0d07fbb408d00621c34c8c463a094c060a30c12728e08a2268e4658114",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-redeem-538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
      actAs: [
        "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          createdEventBlob:
            "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "002d21eded18e6341741802ccc4906153b534c78687e06d09ccad24babd16d2c99ca1212200620a83f6153aed2831631311c7775776d31031d9b3f45ca6b14d9e39db2b645",
          createdEventBlob:
            "CgMyLjESsAUKRQAtIe3tGOY0F0GALMxJBhU7U0x4aH4G0JzK0kur0W0smcoSEiAGIKg/YVOu0oMWMTEcd3V3bTEDHZs/RcprFNnjnbK2RRINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjmAKoVuwWEGAEIqCiYKJAgBEiAnDI+j3SCfzahJEB88Lru0MnwMwOIA/VxWgrJtAgNUKBAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00e4553eb96e538808ae36c3dca734126bf009f8d62cc88310703319522b1c311aca121220ecbc3f0d07fbb408d00621c34c8c463a094c060a30c12728e08a2268e4658114",
          createdEventBlob:
            "CgMyLjES4wUKRQDkVT65blOICK42w9ynNBJr8An41izIgxBwMxlSKxwxGsoSEiDsvD8NB/u0CNAGIcNMjEY6CUwGCjDBJyjgiiJo5GWBFBIDbnR0Gm4KQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczItMDVlOGIxMDc6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpRCk9CTXdvcm1ob2xlLW50dDowYTRkZjc2NTAxYzE0MDVkNGJlNjEzNTFjZTQ4NjYxODk3YzY1Y2Y0ZTg0Y2RkOGRjMDNkM2Q3OTY4OWIwZDVhKllTZGtVc2VyLXMyLTA1ZThiMTA3OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjm3cdFuwWEGAEIqCiYKJAgBEiDf22kBIk5N3WWERsL2/T09q+bOEU3sqagIzbEE7Ql35xAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8&digest=538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50&recipient=SdkUser-s2-05e8b107%3A%3A1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          createdEventBlob:
            "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
            admin:
              "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "002d21eded18e6341741802ccc4906153b534c78687e06d09ccad24babd16d2c99ca1212200620a83f6153aed2831631311c7775776d31031d9b3f45ca6b14d9e39db2b645",
          createdEventBlob:
            "CgMyLjESsAUKRQAtIe3tGOY0F0GALMxJBhU7U0x4aH4G0JzK0kur0W0smcoSEiAGIKg/YVOu0oMWMTEcd3V3bTEDHZs/RcprFNnjnbK2RRINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjmAKoVuwWEGAEIqCiYKJAgBEiAnDI+j3SCfzahJEB88Lru0MnwMwOIA/VxWgrJtAgNUKBAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            namespace:
              "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
            prefix: {
              tag: "DigestNibblePrefix",
              value: "",
            },
            consumed: {
              map: [],
            },
          },
        },
        {
          role: "DepositPreapproval",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00e4553eb96e538808ae36c3dca734126bf009f8d62cc88310703319522b1c311aca121220ecbc3f0d07fbb408d00621c34c8c463a094c060a30c12728e08a2268e4658114",
          createdEventBlob:
            "CgMyLjES4wUKRQDkVT65blOICK42w9ynNBJr8An41izIgxBwMxlSKxwxGsoSEiDsvD8NB/u0CNAGIcNMjEY6CUwGCjDBJyjgiiJo5GWBFBIDbnR0Gm4KQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczItMDVlOGIxMDc6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpRCk9CTXdvcm1ob2xlLW50dDowYTRkZjc2NTAxYzE0MDVkNGJlNjEzNTFjZTQ4NjYxODk3YzY1Y2Y0ZTg0Y2RkOGRjMDNkM2Q3OTY4OWIwZDVhKllTZGtVc2VyLXMyLTA1ZThiMTA3OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjm3cdFuwWEGAEIqCiYKJAgBEiDf22kBIk5N3WWERsL2/T09q+bOEU3sqagIzbEE7Ql35xAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            owner:
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 488,
              nodeId: 1,
              contractId:
                "00f6c6fec3a5c42ed3795869b5275cb0b8a6f969d380ee31f54cf706e6e0681dc0ca12122096f242f8e1d0775bc71eec30803916a2579079eeba5e209f595bd86db7e3da64",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "sdk-lock-s2",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:27:56.442160Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIgQUSBK3X53w=",
      },
    ],
    transaction: {
      updateId:
        "122034d5b92e0ef54d04ea73e4c21f85a698b7493ebc50f2fc868e83bc1d49d0e955",
      commandId:
        "ntt-private-redeem-538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
      workflowId: "",
      effectiveAt: "2026-12-03T21:28:02.433346Z",
      events: [
        {
          ExercisedEvent: {
            offset: 491,
            nodeId: 0,
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              replayNodeCid:
                "002d21eded18e6341741802ccc4906153b534c78687e06d09ccad24babd16d2c99ca1212200620a83f6153aed2831631311c7775776d31031d9b3f45ca6b14d9e39db2b645",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100e31de1be6fddbbcfc5e6cd7c73b73f31847b2d426f88e393cd5dcdf1de9e6647708e6ee333dfbb962f6b0093723f70dafd2e1ce837154651afb80a90b55ca2f9006b11dee2000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f322b54c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c16f322b5400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              depositPreapprovalCid:
                "00e4553eb96e538808ae36c3dca734126bf009f8d62cc88310703319522b1c311aca121220ecbc3f0d07fbb408d00621c34c8c463a094c060a30c12728e08a2268e4658114",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              decimals: "8",
              amount: "250000000.0000000000",
              sourceToken: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000dd",
              },
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7",
              },
              recipientChain: "75",
              additionalPayload: {
                tag: "HexBytes",
                value: "",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 491,
            nodeId: 1,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 491,
            nodeId: 2,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "01000000000100e31de1be6fddbbcfc5e6cd7c73b73f31847b2d426f88e393cd5dcdf1de9e6647708e6ee333dfbb962f6b0093723f70dafd2e1ce837154651afb80a90b55ca2f9006b11dee2000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f322b54c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c16f322b5400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              namespace:
                "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
              replayNodeCid:
                "002d21eded18e6341741802ccc4906153b534c78687e06d09ccad24babd16d2c99ca1212200620a83f6153aed2831631311c7775776d31031d9b3f45ca6b14d9e39db2b645",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 5,
            exerciseResult: {
              _1: {
                version: "1",
                guardianSetIndex: "0",
                signatures: [
                  {
                    guardianIndex: "0",
                    r: {
                      tag: "EcdsaSignatureR",
                      value:
                        "e31de1be6fddbbcfc5e6cd7c73b73f31847b2d426f88e393cd5dcdf1de9e6647",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "708e6ee333dfbb962f6b0093723f70dafd2e1ce837154651afb80a90b55ca2f9",
                    },
                    v: "0",
                  },
                ],
                timestamp: "1796333282",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "000661c16f322b54",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c16f322b5400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b11dee2000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f322b54c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c16f322b5400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
                },
              },
              _2: "005b79e4224ea02664523258435922f44acff85e50c523a36a35abfc10a1ec3bdeca121220a28096e5445c6b4196776df32bf95b387d926d00dbacdce7c18c8135fe371ba8",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 491,
            nodeId: 4,
            contractId:
              "002d21eded18e6341741802ccc4906153b534c78687e06d09ccad24babd16d2c99ca1212200620a83f6153aed2831631311c7775776d31031d9b3f45ca6b14d9e39db2b645",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "005b79e4224ea02664523258435922f44acff85e50c523a36a35abfc10a1ec3bdeca121220a28096e5445c6b4196776df32bf95b387d926d00dbacdce7c18c8135fe371ba8",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 491,
            nodeId: 5,
            contractId:
              "005b79e4224ea02664523258435922f44acff85e50c523a36a35abfc10a1ec3bdeca121220a28096e5445c6b4196776df32bf95b387d926d00dbacdce7c18c8135fe371ba8",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              namespace:
                "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:02.433346Z",
            packageName: "wormhole-core",
            representativePackageId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 491,
            nodeId: 7,
            contractId:
              "00e4553eb96e538808ae36c3dca734126bf009f8d62cc88310703319522b1c311aca121220ecbc3f0d07fbb408d00621c34c8c463a094c060a30c12728e08a2268e4658114",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {},
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 491,
            nodeId: 8,
            contractId:
              "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              outputCids: [
                "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 491,
            nodeId: 9,
            contractId:
              "005e10e10d58598d431cafe75cc49df6621ec122cd846082201d1f9237b34020aaca121220a1d906c512a261d3bd7c68b8b15e79dc633c0d1844289528d75afbb0a16b9c02",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
              },
              owner:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:02.433346Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
      ],
      offset: 491,
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      traceContext: {
        traceparent: "00-bd89e58ba8c2733971fd65edcce993d1-60605df7414e40ad-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T21:28:02.451452Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "01000000000100e31de1be6fddbbcfc5e6cd7c73b73f31847b2d426f88e393cd5dcdf1de9e6647708e6ee333dfbb962f6b0093723f70dafd2e1ce837154651afb80a90b55ca2f9006b11dee2000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f322b54c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c16f322b5400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              replayNodeCid:
                "001fe90d5b38f6dd33cae42520c8de0ba34a31fb28c785334341a56a59003d7725ca121220290166d31d61f8fba35e5f2200b2e24775a1aec2a9e625d1a8879144844d4a1f",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000f47da2546860c0b1c0c2f223f11e6c5a15132b0adac48fcacfa2a5f387414823f70f9cb8fe6062bc75e30a4a858d674d7b473f3ffb37f5edec791361af92262006b11dee9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f99d928c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da0091000000000000000000000000000000000000000000000000000661c16f99d92800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ledgerCid:
                "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "004685625a7a5d4612e91ed46c2afebfe240524bf19126b81f6bdbb4dee3c080b6ca121220f68049ae038d58c0df1ac702363c8ddbe71f9b639e7a96de6821462358181a43",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-redeem-10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1",
      actAs: [
        "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          createdEventBlob:
            "CgMyLjES0wwKRQA6+CmB6JnVpHgrIDKA0xQiZbwCE1vA3yXFD342fvenAsoSEiCVBR1NOrYK++fZ/qtqI71HrH0B36ksBqhE4nmKlmrpxRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkBjNmE5MGQ4YWEyNDNiYWRkZTU0ODZiYmVjNmViMjQ3YjdlNTFjNDEyNDNjODgzZDM4Yjk2NGJhMjA3MTQ4Njc3CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMAoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgHt/N/XXRm2SpPX/zyzOVzYXKysHUiq+llMqGQpAkXX8QHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "001fe90d5b38f6dd33cae42520c8de0ba34a31fb28c785334341a56a59003d7725ca121220290166d31d61f8fba35e5f2200b2e24775a1aec2a9e625d1a8879144844d4a1f",
          createdEventBlob:
            "CgMyLjESsAUKRQAf6Q1bOPbdM8rkJSDI3gujSjH7KMeFM0NBpWpZAD13JcoSEiApAWbTHWH4+6NeXyIAsuJHdaGuwqnmJdGoh5FEhE1KHxINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjl/cZ5uwWEGAEIqCiYKJAgBEiDOXY3en64JGUlla83wKROBcyqHHc8btowjbEyrXOa2WBAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
          createdEventBlob:
            "CgMyLjES8QUKRQD8PaHcmm+MhlW3Dje1wxKO4vlUkx11/k7axU0kRZOFj8oSEiBJnVl/fLAf39C2nha+4Qkm/xsxoi2K+RDqdl7IdSqzORIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFANJ9Tm3J2PeBgwueZ8kzD3gWonShn9AJdsyEYFrrwrgzyhISILWC0wClbCfL8JlL6dz1RwTTLCkASruRpRwe8Pq+ApX4KmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOQmxlG/BYQYAQioKJgokCAESIMv5FZjiYem4qJEHHFfGDdFGZoVjoMVD+Eo/BMUA3dEqEB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
          createdEventBlob:
            "CgMyLjESuAUKRQDSfU5tydj3gYMLnmfJMw94FqJ0oZ/QCXbMhGBa68K4M8oSEiC1gtMApWwny/CZS+nc9UcE0ywpAEq7kaUcHvD6vgKV+BINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoPCg1CC3Nkay1sb2NrLXMyCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOQmxlG/BYQYAQioKJgokCAESIMfUm7kfjrdHUAI13djxg3ISbx9nbrEr54Gg3gOBCJ6VEB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "004685625a7a5d4612e91ed46c2afebfe240524bf19126b81f6bdbb4dee3c080b6ca121220f68049ae038d58c0df1ac702363c8ddbe71f9b639e7a96de6821462358181a43",
          createdEventBlob:
            "CgMyLjESsQUKRQBGhWJael1GEuke1Gwq/r/iQFJL8ZEmuB9r27Te48CAtsoSEiD2gEmuA41YwN8axwI2PI3b5x+bY556lt5oIUYjWBgaQxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMipZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5uyfMbsFhBgBCKgomCiQIARIgNK/2zqfOdSnhQ0dzdze+r6i5Ele35mLxTbLbY/+40uMQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da&digest=10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1&recipient=SdkUser-s2-05e8b107%3A%3A1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          createdEventBlob:
            "CgMyLjES0wwKRQA6+CmB6JnVpHgrIDKA0xQiZbwCE1vA3yXFD342fvenAsoSEiCVBR1NOrYK++fZ/qtqI71HrH0B36ksBqhE4nmKlmrpxRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkBjNmE5MGQ4YWEyNDNiYWRkZTU0ODZiYmVjNmViMjQ3YjdlNTFjNDEyNDNjODgzZDM4Yjk2NGJhMjA3MTQ4Njc3CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMAoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgHt/N/XXRm2SpPX/zyzOVzYXKysHUiq+llMqGQpAkXX8QHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-lock-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "c6a90d8aa243badde5486bbec6eb247b7e51c41243c883d38b964ba207148677",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "001fe90d5b38f6dd33cae42520c8de0ba34a31fb28c785334341a56a59003d7725ca121220290166d31d61f8fba35e5f2200b2e24775a1aec2a9e625d1a8879144844d4a1f",
          createdEventBlob:
            "CgMyLjESsAUKRQAf6Q1bOPbdM8rkJSDI3gujSjH7KMeFM0NBpWpZAD13JcoSEiApAWbTHWH4+6NeXyIAsuJHdaGuwqnmJdGoh5FEhE1KHxINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjl/cZ5uwWEGAEIqCiYKJAgBEiDOXY3en64JGUlla83wKROBcyqHHc8btowjbEyrXOa2WBAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            namespace:
              "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
            prefix: {
              tag: "DigestNibblePrefix",
              value: "",
            },
            consumed: {
              map: [],
            },
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
          createdEventBlob:
            "CgMyLjES8QUKRQD8PaHcmm+MhlW3Dje1wxKO4vlUkx11/k7axU0kRZOFj8oSEiBJnVl/fLAf39C2nha+4Qkm/xsxoi2K+RDqdl7IdSqzORIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFANJ9Tm3J2PeBgwueZ8kzD3gWonShn9AJdsyEYFrrwrgzyhISILWC0wClbCfL8JlL6dz1RwTTLCkASruRpRwe8Pq+ApX4KmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOQmxlG/BYQYAQioKJgokCAESIMv5FZjiYem4qJEHHFfGDdFGZoVjoMVD+Eo/BMUA3dEqEB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
          createdEventBlob:
            "CgMyLjESuAUKRQDSfU5tydj3gYMLnmfJMw94FqJ0oZ/QCXbMhGBa68K4M8oSEiC1gtMApWwny/CZS+nc9UcE0ywpAEq7kaUcHvD6vgKV+BINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoPCg1CC3Nkay1sb2NrLXMyCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOQmxlG/BYQYAQioKJgokCAESIMfUm7kfjrdHUAI13djxg3ISbx9nbrEr54Gg3gOBCJ6VEB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-lock-s2",
            },
            owner:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "004685625a7a5d4612e91ed46c2afebfe240524bf19126b81f6bdbb4dee3c080b6ca121220f68049ae038d58c0df1ac702363c8ddbe71f9b639e7a96de6821462358181a43",
          createdEventBlob:
            "CgMyLjESsQUKRQBGhWJael1GEuke1Gwq/r/iQFJL8ZEmuB9r27Te48CAtsoSEiD2gEmuA41YwN8axwI2PI3b5x+bY556lt5oIUYjWBgaQxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMipZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5uyfMbsFhBgBCKgomCiQIARIgNK/2zqfOdSnhQ0dzdze+r6i5Ele35mLxTbLbY/+40uMQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            owner:
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-lock-s2",
            },
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 495,
              nodeId: 6,
              contractId:
                "00e5bf1b0230ed4a2abef534e5a43313b7444a0c96c1b03d486c007ebab36f9473ca121220ed66729b07b996f67c19345d6123af4d6734fa383ac35510cce47e9ee368625a",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "1.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:28:08.443472Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIjQUSBIDQI+0=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 498,
              nodeId: 7,
              contractId:
                "0046fcb6998d3790162fa55488dea833b9033b0668a92fae43125c3b9c90edcfbcca121220ac58863664b6baef951ce2d0166cf890a8742aea2f9ec08dd014bd0389ce615b",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "98.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                      id: "sdk-lock-s2",
                    },
                    amount: "98.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:28:08.861961Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIlQUSBIDQI+0=",
      },
    ],
    transaction: {
      updateId:
        "1220d9fede58df6176fa8d97a5f9c46f31c9b1cef143dfe41f4f647e4470daf1e23e",
      commandId:
        "ntt-private-redeem-10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1",
      workflowId: "",
      effectiveAt: "2026-12-03T21:28:14.768407Z",
      events: [
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 0,
            contractId:
              "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              replayNodeCid:
                "001fe90d5b38f6dd33cae42520c8de0ba34a31fb28c785334341a56a59003d7725ca121220290166d31d61f8fba35e5f2200b2e24775a1aec2a9e625d1a8879144844d4a1f",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000f47da2546860c0b1c0c2f223f11e6c5a15132b0adac48fcacfa2a5f387414823f70f9cb8fe6062bc75e30a4a858d674d7b473f3ffb37f5edec791361af92262006b11dee9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f99d928c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da0091000000000000000000000000000000000000000000000000000661c16f99d92800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ledgerCid:
                "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "004685625a7a5d4612e91ed46c2afebfe240524bf19126b81f6bdbb4dee3c080b6ca121220f68049ae038d58c0df1ac702363c8ddbe71f9b639e7a96de6821462358181a43",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 17,
            exerciseResult: {
              _1: "00e7cffa3c58ca2ade4ecf63a64cb9324cb932e00de3fa663d19496d39afd26334ca1212203b5672f5e165e6c101c269a8a57c035a19a226c699cde3a5afccf62bfdc4c31e",
              _2: {
                decimals: "8",
                amount: "50000000.0000000000",
                sourceToken: {
                  tag: "UniversalAddress",
                  value:
                    "00000000000000000000000000000000000000000000000000000000000000dd",
                },
                recipientAddress: {
                  tag: "UniversalAddress",
                  value:
                    "491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7",
                },
                recipientChain: "75",
                additionalPayload: {
                  tag: "HexBytes",
                  value: "",
                },
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 2,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 3,
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001000f47da2546860c0b1c0c2f223f11e6c5a15132b0adac48fcacfa2a5f387414823f70f9cb8fe6062bc75e30a4a858d674d7b473f3ffb37f5edec791361af92262006b11dee9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f99d928c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da0091000000000000000000000000000000000000000000000000000661c16f99d92800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              namespace:
                "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
              replayNodeCid:
                "001fe90d5b38f6dd33cae42520c8de0ba34a31fb28c785334341a56a59003d7725ca121220290166d31d61f8fba35e5f2200b2e24775a1aec2a9e625d1a8879144844d4a1f",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              _1: {
                version: "1",
                guardianSetIndex: "0",
                signatures: [
                  {
                    guardianIndex: "0",
                    r: {
                      tag: "EcdsaSignatureR",
                      value:
                        "0f47da2546860c0b1c0c2f223f11e6c5a15132b0adac48fcacfa2a5f38741482",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "3f70f9cb8fe6062bc75e30a4a858d674d7b473f3ffb37f5edec791361af92262",
                    },
                    v: "0",
                  },
                ],
                timestamp: "1796333289",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "000661c16f99d928",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da0091000000000000000000000000000000000000000000000000000661c16f99d92800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b11dee9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f99d928c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da0091000000000000000000000000000000000000000000000000000661c16f99d92800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1",
                },
              },
              _2: "008bddc4968fa414c0e69b70349af1c62f1c5b0a9e8d715237d25199375329bfefca121220d8397bdfdcb7a9890cf3bf6ff1fca7674a2b03a97e458ba4a568592179acfdf8",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 5,
            contractId:
              "001fe90d5b38f6dd33cae42520c8de0ba34a31fb28c785334341a56a59003d7725ca121220290166d31d61f8fba35e5f2200b2e24775a1aec2a9e625d1a8879144844d4a1f",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "008bddc4968fa414c0e69b70349af1c62f1c5b0a9e8d715237d25199375329bfefca121220d8397bdfdcb7a9890cf3bf6ff1fca7674a2b03a97e458ba4a568592179acfdf8",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 501,
            nodeId: 6,
            contractId:
              "008bddc4968fa414c0e69b70349af1c62f1c5b0a9e8d715237d25199375329bfefca121220d8397bdfdcb7a9890cf3bf6ff1fca7674a2b03a97e458ba4a568592179acfdf8",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              namespace:
                "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:14.768407Z",
            packageName: "wormhole-core",
            representativePackageId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 9,
            contractId:
              "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              transfer: {
                sender:
                  "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                receiver:
                  "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-lock-s2",
                },
                requestedAt: "2026-12-03T21:28:14.768407Z",
                executeBefore: "2026-12-04T21:28:14.768407Z",
                inputHoldingCids: [
                  "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
                ],
                meta: {
                  values: {},
                },
              },
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "004685625a7a5d4612e91ed46c2afebfe240524bf19126b81f6bdbb4dee3c080b6ca121220f68049ae038d58c0df1ac702363c8ddbe71f9b639e7a96de6821462358181a43",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 14,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "008d3f91c1c03447f5d0e96d8387d5e7e9089c7e049c973549432ba851ff65ee67ca121220c1e7f7ff35bbfd89bd7818cebb7e4ef0bf19c141913ba2cfc996d8a7600f3055",
                  ],
                },
              },
              senderChangeCids: [
                "003dd0a78c4a8ac22ccb2263511c51dd03cc344612925eec1ac568ac66597714e8ca121220c77d731f98b6a1d2bfd3c3a2b059fe1c67fd2133acf17855b0e4b60e06c70469",
              ],
              meta: {
                values: {},
              },
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 11,
            contractId:
              "00d27d4e6dc9d8f781830b9e67c9330f7816a274a19fd00976cc84605aebc2b833ca121220b582d300a56c27cbf0994be9dcf54704d32c29004abb91a51c1ef0fabe0295f8",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 11,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 501,
            nodeId: 12,
            contractId:
              "003dd0a78c4a8ac22ccb2263511c51dd03cc344612925eec1ac568ac66597714e8ca121220c77d731f98b6a1d2bfd3c3a2b059fe1c67fd2133acf17855b0e4b60e06c70469",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:14.768407Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 13,
            contractId:
              "004685625a7a5d4612e91ed46c2afebfe240524bf19126b81f6bdbb4dee3c080b6ca121220f68049ae038d58c0df1ac702363c8ddbe71f9b639e7a96de6821462358181a43",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "sdk-lock-s2",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "008d3f91c1c03447f5d0e96d8387d5e7e9089c7e049c973549432ba851ff65ee67ca121220c1e7f7ff35bbfd89bd7818cebb7e4ef0bf19c141913ba2cfc996d8a7600f3055",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 501,
            nodeId: 14,
            contractId:
              "008d3f91c1c03447f5d0e96d8387d5e7e9089c7e049c973549432ba851ff65ee67ca121220c1e7f7ff35bbfd89bd7818cebb7e4ef0bf19c141913ba2cfc996d8a7600f3055",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:14.768407Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 501,
            nodeId: 16,
            contractId:
              "00fc3da1dc9a6f8c8655b70e37b5c3128ee2f954931d75fe4edac54d244593858fca121220499d597f7cb01fdfd0b69e16bee10926ff1b31a22d8af910ea765ec8752ab339",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "003dd0a78c4a8ac22ccb2263511c51dd03cc344612925eec1ac568ac66597714e8ca121220c77d731f98b6a1d2bfd3c3a2b059fe1c67fd2133acf17855b0e4b60e06c70469",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            lastDescendantNodeId: 17,
            exerciseResult:
              "00e7cffa3c58ca2ade4ecf63a64cb9324cb932e00de3fa663d19496d39afd26334ca1212203b5672f5e165e6c101c269a8a57c035a19a226c699cde3a5afccf62bfdc4c31e",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 501,
            nodeId: 17,
            contractId:
              "00e7cffa3c58ca2ade4ecf63a64cb9324cb932e00de3fa663d19496d39afd26334ca1212203b5672f5e165e6c101c269a8a57c035a19a226c699cde3a5afccf62bfdc4c31e",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "003dd0a78c4a8ac22ccb2263511c51dd03cc344612925eec1ac568ac66597714e8ca121220c77d731f98b6a1d2bfd3c3a2b059fe1c67fd2133acf17855b0e4b60e06c70469",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            ],
            observers: [],
            createdAt: "2026-12-03T21:28:14.768407Z",
            packageName: "ntt",
            representativePackageId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
            acsDelta: false,
          },
        },
      ],
      offset: 501,
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      traceContext: {
        traceparent: "00-eb4f226d6a62d872e48c1f3ff0c939e8-d5dd92325719534f-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T21:28:14.790516Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001000f47da2546860c0b1c0c2f223f11e6c5a15132b0adac48fcacfa2a5f387414823f70f9cb8fe6062bc75e30a4a858d674d7b473f3ffb37f5edec791361af92262006b11dee9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c16f99d928c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da0091000000000000000000000000000000000000000000000000000661c16f99d92800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
        createdEventBlob:
          "CgMyLjES0wwKRQA6+CmB6JnVpHgrIDKA0xQiZbwCE1vA3yXFD342fvenAsoSEiCVBR1NOrYK++fZ/qtqI71HrH0B36ksBqhE4nmKlmrpxRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkBjNmE5MGQ4YWEyNDNiYWRkZTU0ODZiYmVjNmViMjQ3YjdlNTFjNDEyNDNjODgzZDM4Yjk2NGJhMjA3MTQ4Njc3CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMAoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI59bepbsFhBgBCKgomCiQIARIgHt/N/XXRm2SpPX/zyzOVzYXKysHUiq+llMqGQpAkXX8QHg==",
        synchronizerId:
          "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        createArgument: {
          namespace:
            "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          nttCustody:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "c6a90d8aa243badde5486bbec6eb247b7e51c41243c883d38b964ba207148677",
          },
          peers: [
            [
              "2",
              {
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                transceiverAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                decimals: "18",
              },
            ],
          ],
          factory: {
            tag: "TransferFactoryCid",
            value:
              "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          },
          paused: false,
          configEpoch: "2",
        },
      },
      {
        role: "CoreState",
        templateId:
          "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
        contractId:
          "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
        createdEventBlob:
          "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
        synchronizerId:
          "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          chainId: "75",
          governanceChainId: "1",
          governanceContract: {
            tag: "EmitterAddress",
            value:
              "0000000000000000000000000000000000000000000000000000000000000004",
          },
          guardianSetIndex: "0",
          guardianSets: [
            [
              "0",
              {
                members: [
                  {
                    address: {
                      tag: "GuardianAddress",
                      value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                    },
                    publicKey: {
                      tag: "GuardianPublicKey",
                      value:
                        "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                    },
                  },
                ],
              },
            ],
          ],
          messageFee: "0",
          messageFeeGovernanceTimestampSeconds: null,
          feeInstrument: {
            admin:
              "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          consumedGovernance: [],
        },
      },
      {
        role: "covering ReplayNode",
        templateId:
          "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
        contractId:
          "008bddc4968fa414c0e69b70349af1c62f1c5b0a9e8d715237d25199375329bfefca121220d8397bdfdcb7a9890cf3bf6ff1fca7674a2b03a97e458ba4a568592179acfdf8",
        createdEventBlob:
          "CgMyLjESkgYKRQCL3cSWj6QUwOabcDSa8cYvHFsKno1xUjfSUZk3Uym/78oSEiDYOXvf3LepiQzzv2/x/KdnSisDqX5Fi6SlaFkheaz9+BINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6OTYxOTE5MWMzNGFhMDFjZDQyNjMxNzZhZTE2NGYyMjMzY2RkOTZmMDA4YmVmOTYzYzYyYWIwZGVmYWQ1ZmIwMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDEwYjI4ODc0NDIzOGU5OTQ5NjI3YjQ4NjUyOWMxOWIwMGI5YTRhNmIwZTUzZWY4ODMzY2NjNDk5OWZjNTRlZTESAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiORfR7m/BYQYAQioKJgokCAESIELkhODKZ7yS2HUzzEpyAfee/RgJWGLsMPtvdiwvx5FMEB4=",
        synchronizerId:
          "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        createArgument: {
          consumer:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          namespace:
            "ntt:9619191c34aa01cd4263176ae164f2233cdd96f008bef963c62ab0defad5fb03",
          prefix: {
            tag: "DigestNibblePrefix",
            value: "",
          },
          consumed: {
            map: [
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "10b288744238e9949627b486529c19b00b9a4a6b0e53ef8833ccc4999fc54ee1",
                },
                {},
              ],
            ],
          },
        },
      },
      {
        role: "LockedLedger",
        templateId:
          "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "00e7cffa3c58ca2ade4ecf63a64cb9324cb932e00de3fa663d19496d39afd26334ca1212203b5672f5e165e6c101c269a8a57c035a19a226c699cde3a5afccf62bfdc4c31e",
        createdEventBlob:
          "CgMyLjES8QUKRQDnz/o8WMoq3k7PY6ZMuTJMuTLgDeP6Zj0ZSW05r9JjNMoSEiA7VnL14WXmwQHCaailfANaGaImxpnN46WvzPYr/cTDHhIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDA5YjlhM2EzYjRhMTlmOTJhODZmNGVmMjI5NTNjZjk1Yzc3Mjk1NzY2NjIyMDg3NTRhZGQyMWQ2YmJlOTA1ZGEKEAoOMgwxLjAwMDAwMDAwMDAKTQpLWkkKR0pFAD3Qp4xKisIsyyJjURxR3QPMNEYSkl7sGsVorGZZdxToyhISIMd9cx+YtqHSv9PDorBZ/hxn/SEzrPF4VbDktg4GxwRpKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiORfR7m/BYQYAQioKJgokCAESIJTlTBcTWvCPUVxokplRcgYsXfMT+94cxcdnfxml9RqVEB4=",
        synchronizerId:
          "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          },
          balance: "1.0000000000",
          custodyHoldingCids: [
            "003dd0a78c4a8ac22ccb2263511c51dd03cc344612925eec1ac568ac66597714e8ca121220c77d731f98b6a1d2bfd3c3a2b059fe1c67fd2133acf17855b0e4b60e06c70469",
          ],
        },
      },
      {
        role: "tracked custody Holding 0",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
        contractId:
          "003dd0a78c4a8ac22ccb2263511c51dd03cc344612925eec1ac568ac66597714e8ca121220c77d731f98b6a1d2bfd3c3a2b059fe1c67fd2133acf17855b0e4b60e06c70469",
        createdEventBlob:
          "CgMyLjESuAUKRQA90KeMSorCLMsiY1EcUd0DzDRGEpJe7BrFaKxmWXcU6MoSEiDHfXMfmLah0r/Tw6KwWf4cZ/0hM6zxeFWw5LYOBscEaRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoPCg1CC3Nkay1sb2NrLXMyCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKEAoOMgwxLjAwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiORfR7m/BYQYAQioKJgokCAESIOsVCsftmrhKnGeV3NOWAhoZyXzlb4b6LRG9NxjhaTlsEB4=",
        synchronizerId:
          "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        createArgument: {
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          owner:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          amount: "1.0000000000",
        },
      },
      {
        role: "committed TransferFactory",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
        contractId:
          "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
        createdEventBlob:
          "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
        synchronizerId:
          "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
        },
      },
    ],
    missing: [
      {
        role: "recipient TransferPreapproval",
        reason: "no matching contract visible to the reader parties",
      },
    ],
  },
  mintNotFound: {
    error:
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s2-2d0cd0f1::1220cba7bd... and this deployment's instrument",
    requestId: "1164597c188b186833ccaf58e9ebfcc4",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 0046fcb6998d3790162fa55488dea833b9033b0668a92fae43125c3b9c90edcfbcca121220ac58863664b6baef951ce2d0166cf890a8742aea2f9ec08dd014bd0389ce615b",
      correlationId: "a8c018c1-7053-4b6e-bc8e-6746d2aa0ba3",
      traceId: "df7501a9784008cd850595cdae875a78",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "df7501a9784008cd850595cdae875a78",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-03T21:28:26.615798Z', submissionId: 'a8c018c1-7053-4b6e-bc8e-6746d2aa0ba3', actAs: ['SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb'], commandId: 'ntt-private-send-e170e8c1b35a0a07a025c339d1e1333b08ad56506b59e29b252f36aca713d5b1', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "0046fcb6998d3790162fa55488dea833b9033b0668a92fae43125c3b9c90edcfbcca121220ac58863664b6baef951ce2d0166cf890a8742aea2f9ec08dd014bd0389ce615b",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"350154e6a5f59824351b9ab601feb488","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50,Set(SdkUser-s2-05e8b107::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb))","completion_offset":"491","accepted":"true","psid":"synchronizer-1::1220762efc44...::37-0","category":"10","tid":"350154e6a5f59824351b9ab601feb488","definite_answer":"true","existingSubmissionId":"Some(750d1978-a7e3-45d8-9430-6a4aff13fec3)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"bb12c0ee-bb25-41ba-bcb7-7c6942572359","traceId":"b5b1cb4082d2508cb7b366eec7d49de3","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 929e95ce:Wormhole.Core.Replay:ReplayNode:ConsumeDigest on contract 005b79e422 (#4)\\n    in choice 929e95ce:Wormhole.Core.State:CoreState:VerifyAndConsumeVAA on contract 004862bb54 (#2)\\n    in choice fb8acee0:Wormhole.Ntt.Manager:NttManager:Mint on contract 005df56ea0 (#0)\\n    in exercise command fb8acee0:Wormhole.Ntt.Manager:NttManager:Mint on contract 005df56ea0.\\n","category":"9","tid":"b5b1cb4082d2508cb7b366eec7d49de3","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-03T21:28:08.402048Z\', submissionId: \'bb12c0ee-bb25-41ba-bcb7-7c6942572359\', actAs: [\'SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb\'], commandId: \'ntt-private-redeem-538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  executed: {
    vaa: "01000000000100fc885f39883dd61a8a0015c0b6eaa3a68ad121fddf4f36ec60015d93e7d4a2db3af48ef11cf31b8cb36d6fb9bfff43b070637b111b5f8a109f95389413d6414b016b11df00000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661c170ffbabac89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ffe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf80091000000000000000000000000000000000000000000000000000661c170ffbaba00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd491cd9e8b8eace298ab8fe78971e9cccb3ab94392cde45a4deecf625f182d3c7004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8&digest=66c1a8e737d97768676f937b2c078053d3d8abf7998f42f7a9a492ed4cbd538e",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            createdEventBlob:
              "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              namespace:
                "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
              admin:
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              nttCustody:
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              reserveCustodian:
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
              },
              peers: [
                [
                  "2",
                  {
                    managerAddress: {
                      tag: "NttManagerAddress",
                      value:
                        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    transceiverAddress: {
                      tag: "EmitterAddress",
                      value:
                        "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    decimals: "18",
                  },
                ],
              ],
              factory: {
                tag: "BurnMintFactoryCid",
                value:
                  "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            createdEventBlob:
              "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              chainId: "75",
              governanceChainId: "1",
              governanceContract: {
                tag: "EmitterAddress",
                value:
                  "0000000000000000000000000000000000000000000000000000000000000004",
              },
              guardianSetIndex: "0",
              guardianSets: [
                [
                  "0",
                  {
                    members: [
                      {
                        address: {
                          tag: "GuardianAddress",
                          value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                        },
                        publicKey: {
                          tag: "GuardianPublicKey",
                          value:
                            "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                        },
                      },
                    ],
                  },
                ],
              ],
              messageFee: "0",
              messageFeeGovernanceTimestampSeconds: null,
              feeInstrument: {
                admin:
                  "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              consumedGovernance: [],
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
            contractId:
              "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
            createdEventBlob:
              "CgMyLjESngUKRQCfmb79rhidqtRXPoWoPxGuH8/LvefQwXxFgZL3QfNy6MoSEiCTQxRnrdeInizaU9GcnVD0z6oxrIX21vj0UyhlX5uSjxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODFkMmNiOTUyNTQ4NDY3NzFmZDk1OThjMTIzYWY0YWNhMmU3Njc2ZjAzOWFmZGZiNDk3NjEzMzUxMjU1NGE4OQoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjlQTo5vwWEGAEIqCiYKJAgBEiCybvVe1a5ZQix/eOLO5Gqu4x71uoimyE70cHEhY3c0KRAe",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "81d2cb95254846771fd9598c123af4aca2e7676f039afdfb4976133512554a89",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "005b79e4224ea02664523258435922f44acff85e50c523a36a35abfc10a1ec3bdeca121220a28096e5445c6b4196776df32bf95b387d926d00dbacdce7c18c8135fe371ba8",
            createdEventBlob:
              "CgMyLjESkgYKRQBbeeQiTqAmZFIyWENZIvRKz/heUMUjo2o1q/wQoew73soSEiCigJblRFxrQZZ3bfMr+Vs4fZJtANus3OfBjIE1/jcbqBINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDUzOGVjM2VmZTY5ZmE3NzI4ZmRkZmQzZWEzYjRhMmQ0NGZlNDFmNzI2YTM3OTU0ZmNhZDMzNjg0YmVhNDZiNTASAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOUKZMm/BYQYAQioKJgokCAESIOlbmv6awAKfs8vGrF3bQQsBGk99c0+EJXgFfVXTXgErEB4=",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              namespace:
                "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
                    },
                    {},
                  ],
                ],
              },
            },
          },
        ],
        missing: [],
      },
    },
    after: {
      flowUrl:
        "/v1/flows/set-peer?manager=fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8&digest=66c1a8e737d97768676f937b2c078053d3d8abf7998f42f7a9a492ed4cbd538e",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            createdEventBlob:
              "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              namespace:
                "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
              admin:
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              nttCustody:
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              reserveCustodian:
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
              },
              peers: [
                [
                  "2",
                  {
                    managerAddress: {
                      tag: "NttManagerAddress",
                      value:
                        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    transceiverAddress: {
                      tag: "EmitterAddress",
                      value:
                        "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    decimals: "18",
                  },
                ],
              ],
              factory: {
                tag: "BurnMintFactoryCid",
                value:
                  "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
            contractId:
              "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
            createdEventBlob:
              "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              chainId: "75",
              governanceChainId: "1",
              governanceContract: {
                tag: "EmitterAddress",
                value:
                  "0000000000000000000000000000000000000000000000000000000000000004",
              },
              guardianSetIndex: "0",
              guardianSets: [
                [
                  "0",
                  {
                    members: [
                      {
                        address: {
                          tag: "GuardianAddress",
                          value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                        },
                        publicKey: {
                          tag: "GuardianPublicKey",
                          value:
                            "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                        },
                      },
                    ],
                  },
                ],
              ],
              messageFee: "0",
              messageFeeGovernanceTimestampSeconds: null,
              feeInstrument: {
                admin:
                  "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              consumedGovernance: [],
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
            contractId:
              "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
            createdEventBlob:
              "CgMyLjESngUKRQCfmb79rhidqtRXPoWoPxGuH8/LvefQwXxFgZL3QfNy6MoSEiCTQxRnrdeInizaU9GcnVD0z6oxrIX21vj0UyhlX5uSjxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODFkMmNiOTUyNTQ4NDY3NzFmZDk1OThjMTIzYWY0YWNhMmU3Njc2ZjAzOWFmZGZiNDk3NjEzMzUxMjU1NGE4OQoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjlQTo5vwWEGAEIqCiYKJAgBEiCybvVe1a5ZQix/eOLO5Gqu4x71uoimyE70cHEhY3c0KRAe",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "81d2cb95254846771fd9598c123af4aca2e7676f039afdfb4976133512554a89",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "00dfed4a2f99def0eee30b4a70a2400b5a517246c0659e00fbddaa4e903cff8c30ca121220a26da157de933886918efe90b6814db7104fa2be7af6229c7ddd0214c511138b",
            createdEventBlob:
              "CgMyLjES+gYKRQDf7Uovmd7w7uMLSnCiQAtaUXJGwGWeAPvdqk6QPP+MMMoSEiCibaFX3pM4hpGO/pC2gU23EE+ivnr2Ipx93QIUxRETixINd29ybWhvbGUtY29yZRpmCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIpsEapgECmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAArTAQrQAWrNAQrKAQrHAWLEAQpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDUzOGVjM2VmZTY5ZmE3NzI4ZmRkZmQzZWEzYjRhMmQ0NGZlNDFmNzI2YTM3OTU0ZmNhZDMzNjg0YmVhNDZiNTASAgoACmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJANjZjMWE4ZTczN2Q5Nzc2ODY3NmY5MzdiMmMwNzgwNTNkM2Q4YWJmNzk5OGY0MmY3YTlhNDkyZWQ0Y2JkNTM4ZRICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5VBkAccFhBgBCKgomCiQIARIgIyjAbVi5P3W6NFCUm+ST7SxGZKV90NJuMcVd+6IbJO4QHg==",
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              namespace:
                "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "538ec3efe69fa7728fddfd3ea3b4a2d44fe41f726a37954fcad33684bea46b50",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "66c1a8e737d97768676f937b2c078053d3d8abf7998f42f7a9a492ed4cbd538e",
                    },
                    {},
                  ],
                ],
              },
            },
          },
        ],
        missing: [],
      },
    },
  },
  pause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-6b5e258fb1a7218e61fb673b4aaeb011109b54445ad0314429d832447ae00eed",
      actAs: [
        "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 449,
              nodeId: 1,
              contractId:
                "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
              templateId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
                admin:
                  "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                reserveCustodian:
                  "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBd9W6gWWVNp6sbyX0Ixeme36M83PqJ/vrhqETrWk6IwcoSEiBM/pbA1e2u3M+WH2Y30gzKcrxVJckHIleE8Np6ip+LeRIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOaezi27BYQYAQioKJgokCAESIJ3trXazCYTcWBmpFFAznYcQYV15V6q35jDxKD7lEz74EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:27:51.495591Z",
              packageName: "ntt",
              representativePackageId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIrAQSBFYsIXw=",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0071d5a0088173527a4a1ef04b578ac35ef446263b02e30c1d6a1eb5cfd8cec225ca12122050732a2bb7543a991c8bac786cff3192a13c2413a89c0351c1d99a44ec14dfed",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-ba72cae206c4251b43ec712c1d20e0877db8d58394438aee1c9f6a1d6c0a1d26",
      actAs: [
        "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 513,
              nodeId: 1,
              contractId:
                "0071d5a0088173527a4a1ef04b578ac35ef446263b02e30c1d6a1eb5cfd8cec225ca12122050732a2bb7543a991c8bac786cff3192a13c2413a89c0351c1d99a44ec14dfed",
              templateId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
                admin:
                  "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                reserveCustodian:
                  "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
                },
                paused: true,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBx1aAIgXNSekoe8EtXisNe9EYmOwLjDB1qHrXP2M7CJcoSEiBQcyort1Q6mRyLrHhs/zGSoTwkE6icA1HB2ZpE7BTf7RIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAEKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiObbMW3HBYQYAQioKJgokCAESIBq/T7mWY4QH9HRmPNkE+27WUmv7mQK0/7+DpBoZBT4pEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:28:38.687926Z",
              packageName: "ntt",
              representativePackageId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI0wUSBFwOFIg=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "005df56ea059654da7ab1bc97d08c5e99edfa33cdcfa89fefae1a844eb5a4e88c1ca1212204cfe96c0d5edaedccf961f6637d20cca72bc5525c907225784f0da7a8a9f8b79",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  setPeerFull: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00b40b926d97fba10f63430dadf4caaae2dde4a3d05f4d1e6d7f9a2d56202a84fcca1212209854317239c7aa5ca7e8a6b7aa25a4bc93504b314cc0842aad09c6eeb3074be8",
            choice: "SetPeer",
            choiceArgument: {
              chainId: "21",
              peer: {
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a",
                },
                transceiverAddress: {
                  tag: "EmitterAddress",
                  value:
                    "5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b",
                },
                decimals: "9",
              },
              transceiverEmitterCid:
                "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
              coreStateCid:
                "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-8bea64bdde1cbd9dac0a4750807a21ce95482943ce626f27a09e4a46a209ea38",
      actAs: [
        "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
          createdEventBlob:
            "CgMyLjESngUKRQCfmb79rhidqtRXPoWoPxGuH8/LvefQwXxFgZL3QfNy6MoSEiCTQxRnrdeInizaU9GcnVD0z6oxrIX21vj0UyhlX5uSjxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODFkMmNiOTUyNTQ4NDY3NzFmZDk1OThjMTIzYWY0YWNhMmU3Njc2ZjAzOWFmZGZiNDk3NjEzMzUxMjU1NGE4OQoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjlQTo5vwWEGAEIqCiYKJAgBEiCybvVe1a5ZQix/eOLO5Gqu4x71uoimyE70cHEhY3c0KRAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 516,
              nodeId: 1,
              contractId:
                "00b40b926d97fba10f63430dadf4caaae2dde4a3d05f4d1e6d7f9a2d56202a84fcca1212209854317239c7aa5ca7e8a6b7aa25a4bc93504b314cc0842aad09c6eeb3074be8",
              templateId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
                admin:
                  "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                reserveCustodian:
                  "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQC0C5Jtl/uhD2NDDa30yqri3eSj0F9NHm1/mi1WICqE/MoSEiCYVDFyOceqXKfopreqJaS8k1BLMUzAhCqtCcbuswdL6BIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOUYdtXHBYQYAQioKJgokCAESIFP71q1bfLM+ItkMoxyOEuApctjSz3U9rpJFgjL5y5e0EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:28:44.541254Z",
              packageName: "ntt",
              representativePackageId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI1QUSBEbXWPU=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00b40b926d97fba10f63430dadf4caaae2dde4a3d05f4d1e6d7f9a2d56202a84fcca1212209854317239c7aa5ca7e8a6b7aa25a4bc93504b314cc0842aad09c6eeb3074be8",
          createdEventBlob:
            "CgMyLjES6g0KRQC0C5Jtl/uhD2NDDa30yqri3eSj0F9NHm1/mi1WICqE/MoSEiCYVDFyOceqXKfopreqJaS8k1BLMUzAhCqtCcbuswdL6BIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YzVhYmQ4M2M2ZDFjYjliOWI2NjBiZDU1MDY3NTZlNDc1ZDk2NWFkNGNjNjUzNDRlNjlmZWNmMjA5ZDAzOWFmMwpiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZmU5ZGQ4NTQ0NmJmZWM2ODdkOTJlMjU2NTE3YzU0MTk3OTc1M2MwYTVjOTVlYmYyNzMxYWZhN2RhYWE1MmNmOAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKUQpPQk13b3JtaG9sZS1udHQ6MGE0ZGY3NjUwMWMxNDA1ZDRiZTYxMzUxY2U0ODY2MTg5N2M2NWNmNGU4NGNkZDhkYzAzZDNkNzk2ODliMGQ1YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYWZiNzQ2NWMwOWMxYzgxNjA3M2RlODdiODM0YjdhMjc2MzNjZDJiZGFiMTVjNzA5NmE1MjRjYzA3YzQxOGRmNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOUYdtXHBYQYAQioKJgokCAESIFP71q1bfLM+ItkMoxyOEuApctjSz3U9rpJFgjL5y5e0EB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:c5abd83c6d1cb9b9b660bd5506756e475d965ad4cc65344e69fecf209d039af3",
            admin:
              "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "afb7465c09c1c816073de87b834b7a27633cd2bdab15c7096a524cc07c418df4",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "009f99befdae189daad4573e85a83f11ae1fcfcbbde7d0c17c458192f741f372e8ca12122093431467add7889e2cda53d19c9d50f4cfaa31ac85f6d6f8f45328655f9b928f",
          createdEventBlob:
            "CgMyLjESngUKRQCfmb79rhidqtRXPoWoPxGuH8/LvefQwXxFgZL3QfNy6MoSEiCTQxRnrdeInizaU9GcnVD0z6oxrIX21vj0UyhlX5uSjxINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODFkMmNiOTUyNTQ4NDY3NzFmZDk1OThjMTIzYWY0YWNhMmU3Njc2ZjAzOWFmZGZiNDk3NjEzMzUxMjU1NGE4OQoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjlQTo5vwWEGAEIqCiYKJAgBEiCybvVe1a5ZQix/eOLO5Gqu4x71uoimyE70cHEhY3c0KRAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "81d2cb95254846771fd9598c123af4aca2e7676f039afdfb4976133512554a89",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "00b40b926d97fba10f63430dadf4caaae2dde4a3d05f4d1e6d7f9a2d56202a84fcca1212209854317239c7aa5ca7e8a6b7aa25a4bc93504b314cc0842aad09c6eeb3074be8",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  setOwner: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-c5eaffbd7acf32425f6bd2338d86a8b4bc34bdc8b8b4cedbcd7cdcf9c6b495c0",
      actAs: [
        "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 476,
              nodeId: 1,
              contractId:
                "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
              templateId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:64cce512b1f477e18cf36c2d9da9c871e7e155bf6ef26edeea91781424b41576",
                admin:
                  "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                reserveCustodian:
                  "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                  id: "sdk-owned-s2",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "ddb9e6fd354d736e7f7ed92c090d651e8d722da24d5a8e0b52a47a2a268d5442",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "TransferFactoryCid",
                  value:
                    "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQA0t+z2SqAgnYTJ3dyVYmaSlG3ux/FPlXnEiNBvj/oiXcoSEiCTKzHB/yRGGtIvrr9rE4U+hTjo9Yh0afwgaK2n/jpnCBIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6NjRjY2U1MTJiMWY0NzdlMThjZjM2YzJkOWRhOWM4NzFlN2UxNTViZjZlZjI2ZWRlZWE5MTc4MTQyNGI0MTU3NgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpjCmE6X1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBhODQ4MmU2YTZjOWM0YjgwNWM1OWI2M2ZlZThhMGRkZjNkMWZhYTdhOWRjNzhmZWYzNzk1ODFjY2ViYzI0MTNmCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiChAKDkIMc2RrLW93bmVkLXMyChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGRkYjllNmZkMzU0ZDczNmU3ZjdlZDkyYzA5MGQ2NTFlOGQ3MjJkYTI0ZDVhOGUwYjUyYTQ3YTJhMjY4ZDU0NDIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALRkOrGNZEryAFycMgSao9iMOpsjTIAHyp+sXtP7FUrhyhISIHMFSOqWGSIjeCfxTToTAQVtdMy5plTpTWkQJ+5fa5IwCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiKl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5mMjBbsFhBgBCKgomCiQIARIgAsqjQVai3O1kVCQHINPizW+cwHytG8MvVXyWeeaqPjoQHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [],
              createdAt: "2026-12-03T21:27:55.039896Z",
              packageName: "ntt",
              representativePackageId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI+AQSBEHuU50=",
      },
    ],
  },
  accept: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:AdminTransferProposal",
            contractId:
              "00023b07d388c0db23b465f45779e6a854d65288e6daaf6f2adccbcb6b3d32fc0fca121220aec5c0ffc673bd71b4f8354d89d7ff47f9afb36be879f87c9875f6d36cbfe50e",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              managerCid:
                "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
              ledgerCid:
                "00706fbdf239295a8428451328e01f8458b6694a1dada0872ce8078fa2cb464ef6ca121220161a99bd3db56e9d5299ce5b7b46e035fe531045e293015b58200ac165802056",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
              },
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-29edbfc97df92c209dfa9ee0f69623a6d795be3ba410eebd7cc0e4c92fcbbef2",
      actAs: [
        "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
      ],
      disclosedContracts: [
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          createdEventBlob:
            "CgMyLjESrQ0KRQA0t+z2SqAgnYTJ3dyVYmaSlG3ux/FPlXnEiNBvj/oiXcoSEiCTKzHB/yRGGtIvrr9rE4U+hTjo9Yh0afwgaK2n/jpnCBIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6NjRjY2U1MTJiMWY0NzdlMThjZjM2YzJkOWRhOWM4NzFlN2UxNTViZjZlZjI2ZWRlZWE5MTc4MTQyNGI0MTU3NgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpjCmE6X1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBhODQ4MmU2YTZjOWM0YjgwNWM1OWI2M2ZlZThhMGRkZjNkMWZhYTdhOWRjNzhmZWYzNzk1ODFjY2ViYzI0MTNmCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiChAKDkIMc2RrLW93bmVkLXMyChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGRkYjllNmZkMzU0ZDczNmU3ZjdlZDkyYzA5MGQ2NTFlOGQ3MjJkYTI0ZDVhOGUwYjUyYTQ3YTJhMjY4ZDU0NDIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALRkOrGNZEryAFycMgSao9iMOpsjTIAHyp+sXtP7FUrhyhISIHMFSOqWGSIjeCfxTToTAQVtdMy5plTpTWkQJ+5fa5IwCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiKl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5mMjBbsFhBgBCKgomCiQIARIgAsqjQVai3O1kVCQHINPizW+cwHytG8MvVXyWeeaqPjoQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
        {
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00706fbdf239295a8428451328e01f8458b6694a1dada0872ce8078fa2cb464ef6ca121220161a99bd3db56e9d5299ce5b7b46e035fe531045e293015b58200ac165802056",
          createdEventBlob:
            "CgMyLjESgQYKRQBwb73yOSlahChFEyjgH4RYtmlKHa2ghyzoB4+iy0ZO9soSEiAWGpm9PbVunVKZzlt7RuA1/lMQReKTAVtYIArBZYAgVhIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBhODQ4MmU2YTZjOWM0YjgwNWM1OWI2M2ZlZThhMGRkZjNkMWZhYTdhOWRjNzhmZWYzNzk1ODFjY2ViYzI0MTNmChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiMl9TZGtPd25lZEFkbWluLXMyLWZiOWEwZjU4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjnblLtuwWEGAEIqCiYKJAgBEiBwAZZMIkfzwOY9FBTKLjrQGxjF3XoOaDsJwNnmVC7b9RAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
      packageIdSelectionPreference: [
        "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 541,
              nodeId: 1,
              contractId:
                "00023b07d388c0db23b465f45779e6a854d65288e6daaf6f2adccbcb6b3d32fc0fca121220aec5c0ffc673bd71b4f8354d89d7ff47f9afb36be879f87c9875f6d36cbfe50e",
              templateId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:AdminTransferProposal",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                admin:
                  "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                newAdmin:
                  "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
                },
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjEStQcKRQACOwfTiMDbI7Rl9Fd55qhU1lKI5tqvbyrcy8trPTL8D8oSEiCuxcD/xnO9cbT4NU2J1/9H+a+za+h5+HyYdfbTbL/lDhIDbnR0GnEKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaFUFkbWluVHJhbnNmZXJQcm9wb3NhbCKYA2qVAwpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAYTg0ODJlNmE2YzljNGI4MDVjNTliNjNmZWU4YTBkZGYzZDFmYWE3YTlkYzc4ZmVmMzc5NTgxY2NlYmMyNDEzZgoECgIYAipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIyWlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjkAZd5zwWEGAEIqCiYKJAgBEiC+McbnSxt4J3nprcekwC8w5HvLLPiEkKUsz1B9XiuwXhAe",
              interfaceViews: [],
              witnessParties: [
                "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
                "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              observers: [
                "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              ],
              createdAt: "2026-12-03T21:29:20.801024Z",
              packageName: "ntt",
              representativePackageId:
                "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI+QUSBEJB7j8=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          createdEventBlob:
            "CgMyLjESrQ0KRQA0t+z2SqAgnYTJ3dyVYmaSlG3ux/FPlXnEiNBvj/oiXcoSEiCTKzHB/yRGGtIvrr9rE4U+hTjo9Yh0afwgaK2n/jpnCBIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6NjRjY2U1MTJiMWY0NzdlMThjZjM2YzJkOWRhOWM4NzFlN2UxNTViZjZlZjI2ZWRlZWE5MTc4MTQyNGI0MTU3NgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpjCmE6X1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmMKYTpfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBhODQ4MmU2YTZjOWM0YjgwNWM1OWI2M2ZlZThhMGRkZjNkMWZhYTdhOWRjNzhmZWYzNzk1ODFjY2ViYzI0MTNmCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiChAKDkIMc2RrLW93bmVkLXMyChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGRkYjllNmZkMzU0ZDczNmU3ZjdlZDkyYzA5MGQ2NTFlOGQ3MjJkYTI0ZDVhOGUwYjUyYTQ3YTJhMjY4ZDU0NDIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALRkOrGNZEryAFycMgSao9iMOpsjTIAHyp+sXtP7FUrhyhISIHMFSOqWGSIjeCfxTToTAQVtdMy5plTpTWkQJ+5fa5IwCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiKl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5mMjBbsFhBgBCKgomCiQIARIgAsqjQVai3O1kVCQHINPizW+cwHytG8MvVXyWeeaqPjoQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:64cce512b1f477e18cf36c2d9da9c871e7e155bf6ef26edeea91781424b41576",
            admin:
              "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-owned-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "ddb9e6fd354d736e7f7ed92c090d651e8d722da24d5a8e0b52a47a2a268d5442",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "00b6bd925b8ee27c101c8251d5d9cf4e77cdaad36ac993bf8d0a452900b7441bbeca121220689535594af9b0eb0a97a147da6e131e075af9e27f93fde24a743c0fdb99e3bc",
          createdEventBlob:
            "CgMyLjESngUKRQC2vZJbjuJ8EByCUdXZz053zarTasmTv40KRSkAt0QbvsoSEiBolTVZSvmw6wqXoUfabhMeB1r54n+T/eJKdDwP25njvBINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANGVmZDBkYjA3YmY4MDQ3ZWFhMDM5YWUxYzc2NjAyZTZkZWMxOTlmNzBhMzkxMWEwOGM5OTFmNDk4NWRjOWQ5NAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjmYyMFuwWEGAEIqCiYKJAgBEiAtqrm9tpoYG0LMOnHjGmkSACBU+KIAXzuvDLxk/YrF2xAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "4efd0db07bf8047eaa039ae1c76602e6dec199f70a3911a08c991f4985dc9d94",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00706fbdf239295a8428451328e01f8458b6694a1dada0872ce8078fa2cb464ef6ca121220161a99bd3db56e9d5299ce5b7b46e035fe531045e293015b58200ac165802056",
          createdEventBlob:
            "CgMyLjESgQYKRQBwb73yOSlahChFEyjgH4RYtmlKHa2ghyzoB4+iy0ZO9soSEiAWGpm9PbVunVKZzlt7RuA1/lMQReKTAVtYIArBZYAgVhIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBhODQ4MmU2YTZjOWM0YjgwNWM1OWI2M2ZlZThhMGRkZjNkMWZhYTdhOWRjNzhmZWYzNzk1ODFjY2ViYzI0MTNmChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiMl9TZGtPd25lZEFkbWluLXMyLWZiOWEwZjU4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjnblLtuwWEGAEIqCiYKJAgBEiBwAZZMIkfzwOY9FBTKLjrQGxjF3XoOaDsJwNnmVC7b9RAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            admin:
              "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "0034b7ecf64aa0209d84c9dddc95626692946deec7f14f9579c488d06f8ffa225dca121220932b31c1ff24461ad22faebf6b13853e8538e8f5887469fc2068ada7fe3a6708",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "0033ec647d864db9191f4e56ab4cc7f31f1dff153477acb30e2b8f9874136ea6aeca121220f82fa17b9ae6e01a6dc6e2377a1807f58bb8e5f71b0f1fe4e01869746afa5404",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
      ],
    },
  },
  acceptBack: {
    flowUrl:
      "/v1/flows/transfer?manager=a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00d7e8d21fec01f817f334111fbd1dddb51388adf9d6c252212898aa959706b2b2ca1212209bcdda64ac5d1d922d0bee274300a99f85d867259f7da168e4590e2effef292b",
          createdEventBlob:
            "CgMyLjESng0KRQDX6NIf7AH4F/M0ER+9Hd21E4it+dbCUiEomKqVlwayssoSEiCbzdpkrF0dki0L7idDAKmfhdhnJZ99oWjkWQ4u/+8pKxIDbnR0GmYKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIijAlqiQkKSApGQkRudHQ6NjRjY2U1MTJiMWY0NzdlMThjZjM2YzJkOWRhOWM4NzFlN2UxNTViZjZlZjI2ZWRlZWE5MTc4MTQyNGI0MTU3NgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoFCgMYlgEKBAoCGAQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGE4NDgyZTZhNmM5YzRiODA1YzU5YjYzZmVlOGEwZGRmM2QxZmFhN2E5ZGM3OGZlZjM3OTU4MWNjZWJjMjQxM2YKBAoCGAQKhAEKgQFqfwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKEAoOQgxzZGstb3duZWQtczIKEAoOegwKCkxvY2tVbmxvY2sKBAoCGBQKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZGRiOWU2ZmQzNTRkNzM2ZTdmN2VkOTJjMDkwZDY1MWU4ZDcyMmRhMjRkNWE4ZTBiNTJhNDdhMmEyNjhkNTQ0MgrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KElRyYW5zZmVyRmFjdG9yeUNpZBJHSkUAtGQ6sY1kSvIAXJwyBJqj2Iw6myNMgAfKn6xe0/sVSuHKEhIgcwVI6pYZIiN4J/FNOhMBBW10zLmmVOlNaRAn7l9rkjAKBAoCEAAKBAoCGAQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiKlpTZGtPdGhlci1zMi0yZDBjZDBmMTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5Z77jc8FhBgBCKgomCiQIARIgTqfnxzpYRnX8BXsPgCNJB4+SBUTBDFP9adQGA4x+MasQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            namespace:
              "ntt:64cce512b1f477e18cf36c2d9da9c871e7e155bf6ef26edeea91781424b41576",
            admin:
              "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            reserveCustodian:
              "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "sdk-owned-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "ddb9e6fd354d736e7f7ed92c090d651e8d722da24d5a8e0b52a47a2a268d5442",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:Emitter",
          contractId:
            "00b6bd925b8ee27c101c8251d5d9cf4e77cdaad36ac993bf8d0a452900b7441bbeca121220689535594af9b0eb0a97a147da6e131e075af9e27f93fde24a743c0fdb99e3bc",
          createdEventBlob:
            "CgMyLjESngUKRQC2vZJbjuJ8EByCUdXZz053zarTasmTv40KRSkAt0QbvsoSEiBolTVZSvmw6wqXoUfabhMeB1r54n+T/eJKdDwP25njvBINd29ybWhvbGUtY29yZRpiCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANGVmZDBkYjA3YmY4MDQ3ZWFhMDM5YWUxYzc2NjAyZTZkZWMxOTlmNzBhMzkxMWEwOGM5OTFmNDk4NWRjOWQ5NAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjmYyMFuwWEGAEIqCiYKJAgBEiAtqrm9tpoYG0LMOnHjGmkSACBU+KIAXzuvDLxk/YrF2xAe",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "4efd0db07bf8047eaa039ae1c76602e6dec199f70a3911a08c991f4985dc9d94",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "929e95cebd3dd71c3c463d9886f952e1bd256e99ecc045c05d43e0284dc40eee:Wormhole.Core.State:CoreState",
          contractId:
            "004862bb54dd5be0a213640dea192a7a04932fa9518d62e17aa637b204842302f6ca121220989595828db2aae23267a611c7fa09c39b6a2c24997fa91f67d5772115c77a40",
          createdEventBlob:
            "CgMyLjESowkKRQBIYrtU3VvgohNkDeoZKnoEky+pUY1i4XqmN7IEhCMC9soSEiCYlZWCjbKq4jJnphHH+gnDm2osJJl/qR9n1XchFcd6QBINd29ybWhvbGUtY29yZRpkCkA5MjllOTVjZWJkM2RkNzFjM2M0NjNkOTg4NmY5NTJlMWJkMjU2ZTk5ZWNjMDQ1YzA1ZDQzZTAyODRkYzQwZWVlEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgoECgJiACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5HkZWbsFhBgBCKgomCiQIARIg+7i/nHKNvRJeUG0NGuAeGaaL5HiysSK1HGy3pb8EZOAQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s2-4f1df03a::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            consumedGovernance: [],
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0031a3fa2533ed9ac25199d001db9a513caf037a71c6e37578f3f17984f026f0e9ca12122061a5ab4e7743e5d87d32d35765acba3ee224976769cff9c3d9ea0ed8f48364ee",
          createdEventBlob:
            "CgMyLjES9wUKRQAxo/olM+2awlGZ0AHbmlE8rwN6ccbjdXjz8XmE8Cbw6coSEiBhpatOd0Pl2H0y01dlrLo+4iSXZ2nP+cPZ6g7Y9INk7hIDbnR0GmcKQGZiOGFjZWUwOGRmOWQ3MDlmOTk2ZDMzMDc4MmIyYjcwOTUwMjk2OGY1ZGIxZDdkZjA1NGFmNjcyYTM5ZTU3NTUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsUCasICCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYgpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAYTg0ODJlNmE2YzljNGI4MDVjNTliNjNmZWU4YTBkZGYzZDFmYWE3YTlkYzc4ZmVmMzc5NTgxY2NlYmMyNDEzZgoQCg4yDDAuMDAwMDAwMDAwMAoECgJaACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwY2JhN2JkZThkOTdhYWQwMjZiNmUxY2NiNDA0NGJhNWNhODZiOGM0ZjAzNWM4YWUwOGIwMTZhOGM1ZDAyNzBmYjJaU2RrT3RoZXItczItMmQwY2QwZjE6OjEyMjBjYmE3YmRlOGQ5N2FhZDAyNmI2ZTFjY2I0MDQ0YmE1Y2E4NmI4YzRmMDM1YzhhZTA4YjAxNmE4YzVkMDI3MGZiOWe+43PBYQYAQioKJgokCAESIFTeKgjfCpMsl3Z2XXvvELlpjoqRwUg7RijVfklQxeXfEB4=",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            admin:
              "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00b4643ab18d644af2005c9c32049aa3d88c3a9b234c8007ca9fac5ed3fb154ae1ca121220730548ea961922237827f14d3a1301056d74ccb9a654e94d691027ee5f6b9230",
          createdEventBlob:
            "CgMyLjES0wMKRQC0ZDqxjWRK8gBcnDIEmqPYjDqbI0yAB8qfrF7T+xVK4coSEiBzBUjqlhkiI3gn8U06EwEFbXTMuaZU6U1pECfuX2uSMBINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmIqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMGNiYTdiZGU4ZDk3YWFkMDI2YjZlMWNjYjQwNDRiYTVjYTg2YjhjNGYwMzVjOGFlMDhiMDE2YThjNWQwMjcwZmI5qYJybsFhBgBCKgomCiQIARIg4Z2RTEIpEN1vgUulWjDgIDlOdD3y5nx3oMRas8v6qjkQHg==",
          synchronizerId:
            "synchronizer-1::1220762efc44e55d0e6ce4b3a9ec5564e4be010a3cd364f0369ca7badeea5f7ed8fd",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "09b9a3a3b4a19f92a86f4ef22953cf95c7729576662208754add21d6bbe905da",
          contractId:
            "003af82981e899d5a4782b203280d3142265bc02135bc0df25c50f7e367ef7a702ca12122095051d4d3ab60afbe7d9feab6a23bd47ac7d01dfa92c06a844e2798a966ae9c5",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "a8482e6a6c9c4b805c59b63fee8a0ddf3d1faa7a9dc78fef379581ccebc2413f",
          contractId:
            "00d7e8d21fec01f817f334111fbd1dddb51388adf9d6c252212898aa959706b2b2ca1212209bcdda64ac5d1d922d0bee274300a99f85d867259f7da168e4590e2effef292b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOther-s2-2d0cd0f1::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "fe9dd85446bfec687d92e256517c541979753c0a5c95ebf2731afa7daaa52cf8",
          contractId:
            "0033ec647d864db9191f4e56ab4cc7f31f1dff153477acb30e2b8f9874136ea6aeca121220f82fa17b9ae6e01a6dc6e2377a1807f58bb8e5f71b0f1fe4e01869746afa5404",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
            id: "wormhole-ntt:0a4df76501c1405d4be61351ce48661897c65cf4e84cdd8dc03d3d79689b0d5a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::1220cba7bde8d97aad026b6e1ccb4044ba5ca86b8c4f035c8ae08b016a8c5d0270fb",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
      ],
    },
  },
};
