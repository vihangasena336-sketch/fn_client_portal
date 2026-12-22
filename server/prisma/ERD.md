```mermaid
erDiagram

        ModuleKey {
            gs gs
fo fo
pos pos
acr acr
fin fin
hk hk
bqt bqt
mm mm
hr hr
mnt mnt
        }
    


        UserRole {
            ids_admin ids_admin
property_user property_user
        }
    
  "Property" {
    String propertyCode "🗝️"
    String name 
    String edition "❓"
    DateTime activationExpiresAt "❓"
    Int frontOfficeRoomLimit "❓"
    Int posOutletLimit "❓"
    Int banquetVenueLimit "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "PropertyModule" {
    String propertyCode "🗝️"
    ModuleKey moduleKey "🗝️"
    Boolean enabled 
    Int version 
    }
  

  "ModuleScreen" {
    ModuleKey moduleKey "🗝️"
    String screenKey "🗝️"
    String displayName 
    Boolean visible 
    }
  

  "ModuleRow" {
    String id "🗝️"
    String propertyCode 
    ModuleKey moduleKey 
    String screenKey 
    Int rowIndex 
    Json data 
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "ApiSession" {
    String id "🗝️"
    String tokenHash 
    String propertyCode "❓"
    String userId "❓"
    String propertyUserId "❓"
    DateTime expiresAt 
    DateTime createdAt 
    }
  

  "AppUser" {
    String id "🗝️"
    String propertyCode "❓"
    String usernameScope 
    String username 
    String passwordHash 
    UserRole role 
    String firstName "❓"
    String lastName "❓"
    String designation "❓"
    Boolean blocked 
    DateTime restrictedAt "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "AppUserModule" {
    String userId "🗝️"
    ModuleKey moduleKey "🗝️"
    }
  

  "PropertyScreenState" {
    String propertyCode "🗝️"
    ModuleKey moduleKey "🗝️"
    String screenKey "🗝️"
    Boolean notApplicable 
    }
  

  "FoMealPlans" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String planCode "🗝️"
    String name 
    String shortName 
    String breakfast 
    String lunch 
    String dinner 
    }
  

  "FoPlanRateMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String planCode "🗝️"
    String currency 
    Decimal singleRate 
    Decimal doubleRate 
    Decimal tripleRate "❓"
    Decimal quadrupleRate "❓"
    Decimal extraAdult "❓"
    Decimal extraChild "❓"
    }
  

  "FoRoomTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String roomTypeCode "🗝️"
    Int displaySequence 
    String name 
    String shortName 
    Int totalRooms 
    Decimal overBookingPct "❓"
    Int maximumPax 
    Decimal advancePct "❓"
    Decimal cancellationPct "❓"
    Decimal retentionChargePct "❓"
    Int groupCount "❓"
    }
  

  "FoRoomRateMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int rateCode 
    String rateType 
    String description "❓"
    DateTime applicableFrom 
    DateTime applicableTo 
    String currencyCode 
    String roomType 
    String mealPlan 
    Decimal singleRate 
    Decimal dblRate 
    Decimal tripleRate "❓"
    Decimal quadRate "❓"
    Decimal extraAdult "❓"
    Decimal extraChild "❓"
    Int srNo "🗝️"
    }
  

  "FoRoomMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String roomNo "🗝️"
    String roomType 
    String block "❓"
    String floor 
    Int maxPax 
    }
  

  "FoConnectingOppositeRooms" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String relationshipType 
    String fromRoom 
    String toRoom 
    Int srNo "🗝️"
    }
  

  "FoRoomFeatures" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String description "🗝️"
    String code 
    String shortName 
    }
  

  "FoRoomWiseFeatures" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String roomNo "🗝️"
    Boolean feature01 "❓"
    Boolean feature02 "❓"
    Boolean feature03 "❓"
    Boolean feature04 "❓"
    Boolean feature05 "❓"
    Boolean feature06 "❓"
    Boolean feature07 "❓"
    Boolean feature08 "❓"
    Boolean feature09 "❓"
    Boolean feature10 "❓"
    }
  

  "FoCompanyTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String type 
    }
  

  "FoBusinessSources" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String name 
    String shortName 
    }
  

  "FoMarketSegments" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String name 
    String shortName 
    }
  

  "FoGuestStatus" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    }
  

  "FoReservationMode" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String modeCode "🗝️"
    String name 
    String shortName 
    String module 
    }
  

  "FoFlightMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String flightNumber "🗝️"
    String status "🗝️"
    String time 
    String routeFromTo 
    }
  

  "FoRevenueCodes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    String taxDetails 
    Int sacNumber 
    }
  

  "FoBillingInstructions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String description 
    }
  

  "FoOutletSettlements" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String moduleOutlet 
    String cash 
    String uPI 
    String creditCard 
    String company 
    String staff 
    String roomGuest 
    String foreignExchange 
    String cheque 
    String billOnHold 
    String void 
    String coupons 
    String complimentary 
    Int srNo "🗝️"
    }
  

  "FoPayModes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    }
  

  "FoPaidOutReasons" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    }
  

  "FoBlockReasons" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String description 
    }
  

  "FoVehicleDefinition" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int slNo "🗝️"
    String makeOfTheVehicle 
    String modelOfTheVehicle 
    }
  

  "FoGuestTrace" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String traceName 
    String departmentName 
    }
  

  "FoGuestPreferences" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String preference "🗝️"
    Int slNo "🗝️"
    String description 
    }
  

  "FoCompanyProfile" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String title "❓"
    String name "🗝️"
    String companyType 
    String gstNumber "❓"
    String address "❓"
    String city "❓"
    String state "❓"
    String country "❓"
    String zip "❓"
    String phoneNo "❓"
    String mobileNo "❓"
    String faxNo "❓"
    String email "❓"
    String web "❓"
    String contactTitle "❓"
    String contactName "❓"
    String contactDesignation "❓"
    String contactEmailID "❓"
    String contactMobileNo "❓"
    String creditAllowed 
    Int creditDays "❓"
    Decimal creditLimit "❓"
    String currency "❓"
    }
  

  "FoReservations1" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int reservationNumber "🗝️"
    String referenceNo "❓"
    String roomType 
    DateTime reservationDate "❓"
    DateTime arrivalDate 
    String arrivalTime "❓"
    DateTime departureDate 
    String departureTime "❓"
    String reservationStatus 
    Int singleRoomsBooked "❓"
    Int doubleRoomsBooked "❓"
    Int tripleRoomsBooked "❓"
    Int quadrupleRoomsBooked "❓"
    Int mainPax 
    Int extraPax "❓"
    String contactName "❓"
    String contactNo "❓"
    String contactEmailID "❓"
    String taxInclusiveExclusive 
    String rateType 
    Decimal discountPct "❓"
    String currencyCode 
    Decimal roomRate 
    Decimal planRate "❓"
    Decimal extraBedRate "❓"
    Decimal advanceAmount "❓"
    }
  

  "FoReservations2" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int reservationNumber "🗝️"
    String guestTitle "❓"
    String lastName 
    String middleName "❓"
    String firstName "❓"
    String companyName "❓"
    String nationality "❓"
    String planCode 
    String billingInstructions 
    String payMode 
    String marketSegmentName 
    String businessSourceName 
    String reservationMode 
    String guestClassification 
    }
  

  "FoGuestHistory1" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String title 
    String lastName 
    String middleName "❓"
    String firstName 
    String address "❓"
    String city "❓"
    String state "❓"
    String country "❓"
    String zipcode "❓"
    String telephone "❓"
    String mobileNo "❓"
    String designation "❓"
    String nationality 
    String guestClassification 
    String gender 
    String specialInstructions "❓"
    Decimal roomNights "❓"
    String gstNumber "❓"
    String companyCode "❓"
    String companyName "❓"
    String companyAddress "❓"
    String companyCity "❓"
    String companyState "❓"
    String companyCountry "❓"
    String companyZipcode "❓"
    String companyTelephone "❓"
    String companyMobile "❓"
    String companyFax "❓"
    String companyEmail "❓"
    DateTime dateOfAnniversary "❓"
    String smoking "❓"
    DateTime dateOfBirth "❓"
    String guestOccupation "❓"
    String spouseName "❓"
    DateTime spouseDOB "❓"
    String spouseOccupation "❓"
    }
  

  "FoGuestHistory2" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    DateTime arrivalDate 
    DateTime departureDate 
    String roomNo 
    Decimal netAmount 
    Decimal lastRate 
    Int srNo "🗝️"
    }
  

  "FinMainHeads" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int mainHeadCode "🗝️"
    String category 
    String name 
    String shortName 
    }
  

  "FinSubHeads" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int subHeadCode "🗝️"
    String name 
    String shortName 
    String mainHead 
    }
  

  "FinChartOfAccounts" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String accountCode "🗝️"
    String subHeadName 
    String ledgerName 
    String shortName 
    String currency 
    String accountType 
    String glType 
    }
  

  "FinSubLedger" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String accountCode "🗝️"
    String subLedgerName 
    String shortName 
    String mainLedgerName 
    }
  

  "FinTransactionTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int transactionCode "🗝️"
    String name 
    String shortName 
    String bookType 
    String printVoucher 
    String particularsForEachEntry 
    String particularsMandatory 
    }
  

  "MntLocations" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    }
  

  "MntEquipmentCategories" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    }
  

  "MntCostCategories" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    }
  

  "MntShifts" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    String startTime 
    String endTime 
    Int orderNumber 
    }
  

  "MntServiceTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    }
  

  "MntServiceRhythms" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    Int days 
    }
  

  "MntSkills" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    }
  

  "MntEmployees" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int employeeNumber "🗝️"
    String employeeName 
    String designation 
    String skill 
    }
  

  "MntComplaintPriorities" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String longName 
    String shortName 
    Int priorityOrder 
    String color 
    }
  

  "MntComplaintTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String slNo "🗝️"
    String description 
    }
  

  "MntEquipmentMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String name 
    String category 
    String location 
    String roomNo 
    String manufacturer 
    String makeModelNo 
    String serialNo 
    DateTime instalaltionDate 
    String vendorName 
    String address 
    String city 
    String country 
    String currency 
    Decimal value 
    String remarks 
    }
  

  "HrBankDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String name 
    String shortName 
    String address1 
    String address2 "❓"
    String city 
    String state 
    String zipCode 
    String country 
    String telephone1 
    String telephone2 "❓"
    String fax "❓"
    String email "❓"
    }
  

  "HrBranchCodeDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String bankCode "🗝️"
    String branchCode "🗝️"
    String branchName 
    String shortName 
    String address1 
    String address2 "❓"
    String city 
    String state 
    String zipCode 
    String country 
    String telephone1 
    String telephone2 "❓"
    String fax "❓"
    String email "❓"
    }
  

  "HrLanguageDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "HrGradeDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "HrEdCodeDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String name 
    String shortName 
    String edType 
    Int printSequence 
    String employer "❓"
    }
  

  "HrAttendanceCodeDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "HrPropertyAttendanceDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String leaveCode 
    String considerPaidDays 
    String hourlyFlag 
    String isItWorkday 
    }
  

  "HrCategoryCodeDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String categoryCode "🗝️"
    String calculationMethod 
    String name 
    String shortName 
    Decimal takeHome 
    Decimal workHours 
    String roundOffType 
    Decimal roundOffAmount 
    }
  

  "HrEmployeeMaster1" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int employeeId "🗝️"
    String title 
    String lastName 
    String middleName "❓"
    String firstName 
    DateTime dateOfBirth 
    String birthPlace "❓"
    String fatherName "❓"
    String gender 
    String maritalStatus 
    Int heightInCM "❓"
    Decimal weightInKG "❓"
    String nationality 
    String religion "❓"
    String caste "❓"
    String subCaste "❓"
    String residentialAddress1 
    String residentialAddress2 "❓"
    String residentialCity 
    String residentialState 
    String residentialCountry 
    String residentialPinCode 
    String residentialTelephone "❓"
    String residentialEmailID "❓"
    String residentialMobile 
    String permanentAddress1 "❓"
    String permanentAddress2 "❓"
    String permanentCity "❓"
    String permanentState "❓"
    String permanentCountry "❓"
    String permanentPinCode "❓"
    String permanentTelephone "❓"
    String permanentEmailID "❓"
    String additionalInfo "❓"
    }
  

  "HrEmployeeMaster2" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int employeeId "🗝️"
    DateTime dateOfJoining 
    String onContract 
    DateTime dateOfProbation "❓"
    DateTime dateOfConfirmation "❓"
    String payMode 
    String bankName "❓"
    String branchName "❓"
    String account "❓"
    String bloodGroup "❓"
    }
  

  "HrEmployeeMaster3" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int employeeId "🗝️"
    String designation 
    String grade 
    String department 
    String costCenter 
    String category 
    }
  

  "HrEmployeeMaster4" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int employeeCode "🗝️"
    String edCode "🗝️"
    Decimal fixedAmount 
    }
  

  "FoRoomWiseFeatureValue" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    String roomNo "🗝️"
    String featureName "🗝️"
    String value 
    }
  

  "PosSetupOutlets" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String outletCode "🗝️"
    String name 
    String shortName 
    String outletType 
    String linkToFO 
    String linkToFinance 
    String roundOffType 
    Int roundOffAmount 
    String department 
    String costCenter 
    String taxInclusive 
    String multiCurrency 
    String fbOutlet 
    }
  

  "PosOutletSessions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "PosOutletOrderTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String description 
    String shortName 
    }
  

  "PosLinkOutletSessions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String outlet "🗝️"
    String session "🗝️"
    Int order 
    String startingTime 
    String endingTime 
    }
  

  "PosLinkOutletOrderTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String outletCode "🗝️"
    Int kotType "🗝️"
    String kotTypeMode 
    }
  

  "PosNCDepartments" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "PosMenuGroups" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String description 
    String shortName 
    }
  

  "PosServers" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "PosTouchScreenGroups" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String description 
    String shortName 
    }
  

  "PosTableMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String outlet "🗝️"
    String table "🗝️"
    Int maximumCovers 
    String locationView 
    }
  

  "PosKitchens" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String shortName 
    }
  

  "PosOpenItemDefinitions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String menuType "🗝️"
    Decimal ncCost 
    String discountAllowed 
    Int defaultBill 
    }
  

  "PosMenuMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String outletCode 
    Int itemCode 
    String name 
    String shortName 
    String menuGroup 
    String kitchenCode 
    String touchScreenGroup 
    Decimal cost 
    String menuType 
    Int defaultBill 
    Int printOrder 
    String discountFlag 
    String ncFlag 
    String description "❓"
    String uom 
    String currency 
    Decimal rate 
    }
  

  "PosGroupModifiers" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String description 
    }
  

  "PosModifierMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int modifierCode "🗝️"
    String modifierName 
    Decimal charge 
    String group 
    }
  

  "PosLinkItemsGroups" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String outletCode "🗝️"
    Int itemCode "🗝️"
    String group "🗝️"
    }
  

  "AcrCompanyTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String description 
    String type 
    }
  

  "AcrAgingDetails" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int fromDays "🗝️"
    Int toDays 
    String agingDescription 
    }
  

  "AcrCollectionExecutives" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String executiveName 
    String code "🗝️"
    String shortName 
    }
  

  "AcrCompanyProfiles" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String title "❓"
    String name "🗝️"
    String classification 
    String gstNumber "❓"
    String address "🗝️"
    String city 
    String state 
    String country 
    String zip "❓"
    String phone "❓"
    String mobile "❓"
    String fax "❓"
    String email "❓"
    String web "❓"
    String contactTitle "❓"
    String contactName "❓"
    String contactDesignation "❓"
    String contactEmailId "❓"
    String contactMobile "❓"
    String creditAllowed 
    Int creditDays "❓"
    String currency 
    Decimal creditLimit 
    }
  

  "AcrOpeningBalances" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String type 
    String companyCode 
    String outlet "❓"
    Int billReceiptNumber "❓"
    DateTime billReceiptDate "❓"
    String description 
    String currency 
    Decimal transactionAmount 
    }
  

  "HkHouseKeepingStaff" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    String code "🗝️"
    String name 
    }
  

  "HkLaundryServiceTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String name 
    }
  

  "HkLaundryRateTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String name 
    String serviceDuration 
    }
  

  "HkLaundryItemMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    String name 
    String shortName 
    }
  

  "HkLaundryRateMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex 
    Int code "🗝️"
    Int serviceType "🗝️"
    String category "🗝️"
    String rateType "🗝️"
    String currency 
    Decimal rate 
    String taxApplicable 
    }
  

  "BqtBanquetBlockReasons" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    }
  

  "BqtFloor" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String longName 
    String shortName 
    }
  

  "BqtItemType" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    }
  

  "BqtPosMenuGroups" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    String shortName 
    }
  

  "BqtReservationStatus" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String longName 
    String type 
    String colour "❓"
    }
  

  "BqtBanquetMenuGroups" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String longName 
    String shortName 
    Int displaySequence 
    }
  

  "BqtCategory" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String categoryName 
    }
  

  "BqtSubCategory" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String category 
    String subCategoryName 
    }
  

  "BqtEquipmentMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String category 
    String subCategoryName 
    String equipmentName 
    Int inhouseQuantity 
    Decimal inhouseRate 
    String taxDetails 
    }
  

  "BqtAssociatedRoom" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String associatedRoomName 
    String shortName 
    String location 
    String floor 
    String greenRoom 
    String storageRoom 
    String preFunctionArea 
    String units 
    Decimal length 
    Decimal breadth 
    Decimal height 
    String area 
    }
  

  "BqtFunctionRoomFeatures" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    }
  

  "BqtFunctionRoomSetupStyle" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String longName 
    String shortName 
    String setup 
    Int minimumPax 
    Int maximumPax 
    }
  

  "BqtCancellationPolicy" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    Int daysFrom 
    Int daysTo 
    String type 
    Decimal amountValueAmount 
    }
  

  "BqtFunctionRoom1" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String longName 
    String shortName 
    String location 
    String floor 
    String securityType 
    String units 
    Decimal length 
    Decimal breadth 
    Decimal height 
    String area 
    String doors 
    }
  

  "BqtFunctionRoom2" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String functionRoom 
    String associatedRoom 
    }
  

  "BqtFunctionRoom3" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String functionRoom 
    String features 
    }
  

  "BqtFunctionRoom4" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String functionRoom 
    String seatingStyle 
    Int capacity 
    }
  

  "BqtEventTypes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    String type 
    }
  

  "BqtBanquetMenuMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int itemCode 
    String name 
    String shortName 
    String menuGroup 
    String kitchenCode 
    Decimal cost 
    String menuType 
    Int defaultBill 
    Int printOrder 
    String discountFlag 
    String ncFlag 
    String description "❓"
    String uom 
    String currency 
    Decimal rate 
    }
  

  "BqtItemClassification" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int itemCode 
    String banquetMenuGroup 
    String itemType 
    String foodClassification 
    String cateringType 
    }
  

  "BqtServiceManagers" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String name 
    String designation 
    String department 
    String emailId 
    String alternateEmail "❓"
    String mobileNumber 
    String alternateContact "❓"
    }
  

  "MmStoresCreation" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String storeCode 
    String name 
    String shortName 
    String storeType 
    String rateCalculation 
    String mainStore "❓"
    }
  

  "MmItemGroups" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int groupCode 
    String name 
    String shortName 
    String groupType 
    }
  

  "MmItemLocations" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String locationCode 
    String description 
    }
  

  "MmInventoryMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int itemCode 
    String storeName 
    String name 
    String itemGroup 
    String itemType 
    Decimal conversionFactor 
    String convFactorUom 
    String issueUom 
    }
  

  "MmTermsOfPayment" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String code 
    String longName 
    Int sequence 
    }
  

  "MmVendorMaster" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String supplierCode 
    String title "❓"
    String name 
    String address 
    String city 
    String state 
    String country 
    String currency 
    }
  

  "GsPropertyDetails" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String shortName 
    String addressLine1 
    String addressLine2 "❓"
    String addressLine3 "❓"
    String city 
    String state 
    String country 
    String zipCode "❓"
    String telephoneNo "❓"
    String emailId "❓"
    String webAddress "❓"
    String gstNumber "❓"
    String panNumber "❓"
    String tinNumber "❓"
    String cinNumber "❓"
    }
  

  "GsAutoEmailCredentials" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String emailId 
    String passwordCiphertext 
    String smtpAddress 
    Int portNumber 
    String sslTrueFalse 
    }
  

  "GsDepartments" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String description 
    Int code 
    String shortName 
    }
  

  "GsCostCenters" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String description 
    Int code 
    String shortName 
    }
  

  "GsDesignations" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String code 
    String description 
    String shortName 
    String type 
    }
  

  "GsUnitOfMeasurement" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String name 
    String code 
    }
  

  "GsReasonCodes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String module 
    String code 
    String description 
    }
  

  "GsCurrencies" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String currencyCode 
    String name 
    String shortName 
    String type 
    String localForeign 
    Decimal standardRate 
    String millionLakh 
    String textBeforeDecimal 
    String textAfterDecimal 
    Int decimalLength 
    }
  

  "GsExchangeRates" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String currencyCode 
    Decimal exchangeRate 
    }
  

  "GsTaxCodes" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String taxCode 
    String name 
    String shortName 
    String fom 
    String pos 
    String bqt 
    String pur 
    }
  

  "GsTaxStructures" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String revenueName 
    String sacCode "❓"
    }
  

  "GsSetupCreditCards" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String creditCardType 
    Decimal floorLimit 
    Decimal ccPct 
    }
  

  "GsReligions" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    }
  

  "GsOccupations" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    Int code 
    String description 
    }
  

  "GsUpiMode" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String description 
    String code 
    String shortName 
    }
  

  "GsUserCreation1" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String name 
    String shortName 
    String designation 
    String fom 
    String hsk 
    String pos 
    String acr 
    String tel 
    String sm 
    String bnq 
    String mem 
    String fas 
    String inv 
    String cst 
    String pay 
    String eng 
    String gen 
    }
  

  "GsUserCreation2" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    Int rowIndex "🗝️"
    String name 
    String operationAccess 
    String reportsAccess 
    String lookupAccess 
    String setupAccess 
    String creationOfNewUsersGiveAccessToUsers 
    }
  

  "GsTaxStructuresTax" {
    String propertyCode "🗝️"
    ModuleKey moduleKey 
    String revenueName "🗝️"
    String taxCode "🗝️"
    Decimal rate 
    }
  
    "PropertyModule" |o--|| "ModuleKey" : "enum:moduleKey"
    "PropertyModule" }o--|| "Property" : "property"
    "ModuleScreen" |o--|| "ModuleKey" : "enum:moduleKey"
    "ModuleRow" |o--|| "ModuleKey" : "enum:moduleKey"
    "ModuleRow" }o--|| "PropertyModule" : "propertyModule"
    "ModuleRow" }o--|| "ModuleScreen" : "screen"
    "ApiSession" }o--|o "Property" : "property"
    "ApiSession" }o--|o "AppUser" : "user"
    "ApiSession" }o--|o "AppUser" : "propertyUser"
    "AppUser" |o--|| "UserRole" : "enum:role"
    "AppUser" }o--|o "Property" : "property"
    "AppUserModule" |o--|| "ModuleKey" : "enum:moduleKey"
    "AppUserModule" }o--|| "AppUser" : "user"
    "PropertyScreenState" |o--|| "ModuleKey" : "enum:moduleKey"
    "PropertyScreenState" }o--|| "PropertyModule" : "propertyModule"
    "PropertyScreenState" }o--|| "ModuleScreen" : "screen"
    "FoMealPlans" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoMealPlans" }o--|| "PropertyModule" : "propertyModule"
    "FoPlanRateMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoPlanRateMaster" |o--|| "FoMealPlans" : "planCodeRelation"
    "FoPlanRateMaster" }o--|| "PropertyModule" : "propertyModule"
    "FoRoomTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRoomTypes" }o--|| "PropertyModule" : "propertyModule"
    "FoRoomRateMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRoomRateMaster" }o--|| "FoRoomTypes" : "roomTypeRelation"
    "FoRoomRateMaster" }o--|| "FoMealPlans" : "mealPlanRelation"
    "FoRoomRateMaster" }o--|| "PropertyModule" : "propertyModule"
    "FoRoomMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRoomMaster" }o--|| "FoRoomTypes" : "roomTypeRelation"
    "FoRoomMaster" }o--|| "PropertyModule" : "propertyModule"
    "FoConnectingOppositeRooms" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoConnectingOppositeRooms" }o--|| "FoRoomMaster" : "fromRoomRelation"
    "FoConnectingOppositeRooms" }o--|| "FoRoomMaster" : "toRoomRelation"
    "FoConnectingOppositeRooms" }o--|| "PropertyModule" : "propertyModule"
    "FoRoomFeatures" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRoomFeatures" }o--|| "PropertyModule" : "propertyModule"
    "FoRoomWiseFeatures" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRoomWiseFeatures" |o--|| "FoRoomMaster" : "roomNoRelation"
    "FoRoomWiseFeatures" }o--|| "PropertyModule" : "propertyModule"
    "FoCompanyTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoCompanyTypes" }o--|| "PropertyModule" : "propertyModule"
    "FoBusinessSources" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoBusinessSources" }o--|| "PropertyModule" : "propertyModule"
    "FoMarketSegments" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoMarketSegments" }o--|| "PropertyModule" : "propertyModule"
    "FoGuestStatus" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoGuestStatus" }o--|| "PropertyModule" : "propertyModule"
    "FoReservationMode" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoReservationMode" }o--|| "PropertyModule" : "propertyModule"
    "FoFlightMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoFlightMaster" }o--|| "PropertyModule" : "propertyModule"
    "FoRevenueCodes" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRevenueCodes" }o--|| "PropertyModule" : "propertyModule"
    "FoBillingInstructions" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoBillingInstructions" }o--|| "PropertyModule" : "propertyModule"
    "FoOutletSettlements" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoOutletSettlements" }o--|| "PropertyModule" : "propertyModule"
    "FoPayModes" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoPayModes" }o--|| "PropertyModule" : "propertyModule"
    "FoPaidOutReasons" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoPaidOutReasons" }o--|| "PropertyModule" : "propertyModule"
    "FoBlockReasons" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoBlockReasons" }o--|| "PropertyModule" : "propertyModule"
    "FoVehicleDefinition" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoVehicleDefinition" }o--|| "PropertyModule" : "propertyModule"
    "FoGuestTrace" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoGuestTrace" }o--|| "PropertyModule" : "propertyModule"
    "FoGuestPreferences" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoGuestPreferences" }o--|| "PropertyModule" : "propertyModule"
    "FoCompanyProfile" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoCompanyProfile" }o--|| "PropertyModule" : "propertyModule"
    "FoReservations1" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoReservations1" }o--|| "FoRoomTypes" : "roomTypeRelation"
    "FoReservations1" }o--|| "PropertyModule" : "propertyModule"
    "FoReservations2" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoReservations2" }o--|| "FoMealPlans" : "planCodeRelation"
    "FoReservations2" }o--|| "FoPayModes" : "payModeRelation"
    "FoReservations2" }o--|| "FoBillingInstructions" : "billingInstructionsRelation"
    "FoReservations2" }o--|| "FoMarketSegments" : "marketSegmentRelation"
    "FoReservations2" }o--|| "FoBusinessSources" : "businessSourceRelation"
    "FoReservations2" }o--|| "FoReservationMode" : "reservationModeRelation"
    "FoReservations2" |o--|| "FoReservations1" : "reservationNumberRelation"
    "FoReservations2" }o--|| "PropertyModule" : "propertyModule"
    "FoGuestHistory1" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoGuestHistory1" }o--|| "PropertyModule" : "propertyModule"
    "FoGuestHistory2" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoGuestHistory2" }o--|| "FoGuestHistory1" : "codeRelation"
    "FoGuestHistory2" }o--|| "PropertyModule" : "propertyModule"
    "FinMainHeads" |o--|| "ModuleKey" : "enum:moduleKey"
    "FinMainHeads" }o--|| "PropertyModule" : "propertyModule"
    "FinSubHeads" |o--|| "ModuleKey" : "enum:moduleKey"
    "FinSubHeads" }o--|| "PropertyModule" : "propertyModule"
    "FinChartOfAccounts" |o--|| "ModuleKey" : "enum:moduleKey"
    "FinChartOfAccounts" }o--|| "PropertyModule" : "propertyModule"
    "FinSubLedger" |o--|| "ModuleKey" : "enum:moduleKey"
    "FinSubLedger" }o--|| "PropertyModule" : "propertyModule"
    "FinTransactionTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "FinTransactionTypes" }o--|| "PropertyModule" : "propertyModule"
    "MntLocations" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntLocations" }o--|| "PropertyModule" : "propertyModule"
    "MntEquipmentCategories" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntEquipmentCategories" }o--|| "PropertyModule" : "propertyModule"
    "MntCostCategories" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntCostCategories" }o--|| "PropertyModule" : "propertyModule"
    "MntShifts" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntShifts" }o--|| "PropertyModule" : "propertyModule"
    "MntServiceTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntServiceTypes" }o--|| "PropertyModule" : "propertyModule"
    "MntServiceRhythms" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntServiceRhythms" }o--|| "PropertyModule" : "propertyModule"
    "MntSkills" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntSkills" }o--|| "PropertyModule" : "propertyModule"
    "MntEmployees" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntEmployees" }o--|| "MntSkills" : "skillRelation"
    "MntEmployees" }o--|| "PropertyModule" : "propertyModule"
    "MntComplaintPriorities" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntComplaintPriorities" }o--|| "PropertyModule" : "propertyModule"
    "MntComplaintTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntComplaintTypes" }o--|| "PropertyModule" : "propertyModule"
    "MntEquipmentMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "MntEquipmentMaster" }o--|| "MntEquipmentCategories" : "categoryRelation"
    "MntEquipmentMaster" }o--|| "MntLocations" : "locationRelation"
    "MntEquipmentMaster" }o--|| "PropertyModule" : "propertyModule"
    "HrBankDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrBankDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrBranchCodeDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrBranchCodeDefinitions" }o--|| "HrBankDefinitions" : "bank"
    "HrBranchCodeDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrLanguageDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrLanguageDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrGradeDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrGradeDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrEdCodeDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrEdCodeDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrAttendanceCodeDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrAttendanceCodeDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrPropertyAttendanceDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrPropertyAttendanceDefinitions" }o--|| "HrAttendanceCodeDefinitions" : "attendance"
    "HrPropertyAttendanceDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrCategoryCodeDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrCategoryCodeDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "HrEmployeeMaster1" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrEmployeeMaster1" }o--|| "PropertyModule" : "propertyModule"
    "HrEmployeeMaster2" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrEmployeeMaster2" |o--|| "HrEmployeeMaster1" : "employee"
    "HrEmployeeMaster2" }o--|o "HrBankDefinitions" : "bank"
    "HrEmployeeMaster2" }o--|| "PropertyModule" : "propertyModule"
    "HrEmployeeMaster3" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrEmployeeMaster3" |o--|| "HrEmployeeMaster1" : "employee"
    "HrEmployeeMaster3" }o--|| "HrGradeDefinitions" : "gradeRecord"
    "HrEmployeeMaster3" }o--|| "HrCategoryCodeDefinitions" : "categoryRecord"
    "HrEmployeeMaster3" }o--|| "PropertyModule" : "propertyModule"
    "HrEmployeeMaster4" |o--|| "ModuleKey" : "enum:moduleKey"
    "HrEmployeeMaster4" }o--|| "HrEmployeeMaster1" : "employee"
    "HrEmployeeMaster4" }o--|| "HrEdCodeDefinitions" : "earningCode"
    "HrEmployeeMaster4" }o--|| "PropertyModule" : "propertyModule"
    "FoRoomWiseFeatureValue" |o--|| "ModuleKey" : "enum:moduleKey"
    "FoRoomWiseFeatureValue" }o--|| "FoRoomWiseFeatures" : "roomFeature"
    "FoRoomWiseFeatureValue" }o--|| "PropertyModule" : "propertyModule"
    "PosSetupOutlets" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosSetupOutlets" }o--|| "PropertyModule" : "propertyModule"
    "PosOutletSessions" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosOutletSessions" }o--|| "PropertyModule" : "propertyModule"
    "PosOutletOrderTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosOutletOrderTypes" }o--|| "PropertyModule" : "propertyModule"
    "PosLinkOutletSessions" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosLinkOutletSessions" }o--|| "PosSetupOutlets" : "outletRecord"
    "PosLinkOutletSessions" }o--|| "PosOutletSessions" : "sessionRecord"
    "PosLinkOutletSessions" }o--|| "PropertyModule" : "propertyModule"
    "PosLinkOutletOrderTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosLinkOutletOrderTypes" }o--|| "PosSetupOutlets" : "outletRecord"
    "PosLinkOutletOrderTypes" }o--|| "PosOutletOrderTypes" : "orderType"
    "PosLinkOutletOrderTypes" }o--|| "PropertyModule" : "propertyModule"
    "PosNCDepartments" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosNCDepartments" }o--|| "PropertyModule" : "propertyModule"
    "PosMenuGroups" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosMenuGroups" }o--|| "PropertyModule" : "propertyModule"
    "PosServers" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosServers" }o--|| "PropertyModule" : "propertyModule"
    "PosTouchScreenGroups" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosTouchScreenGroups" }o--|| "PropertyModule" : "propertyModule"
    "PosTableMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosTableMaster" }o--|| "PosSetupOutlets" : "outletRecord"
    "PosTableMaster" }o--|| "PropertyModule" : "propertyModule"
    "PosKitchens" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosKitchens" }o--|| "PropertyModule" : "propertyModule"
    "PosOpenItemDefinitions" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosOpenItemDefinitions" }o--|| "PropertyModule" : "propertyModule"
    "PosMenuMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosMenuMaster" }o--|| "PosSetupOutlets" : "outletRecord"
    "PosMenuMaster" }o--|| "PosMenuGroups" : "menuGroupRecord"
    "PosMenuMaster" }o--|| "PosKitchens" : "kitchenRecord"
    "PosMenuMaster" }o--|| "PosTouchScreenGroups" : "touchGroupRecord"
    "PosMenuMaster" }o--|| "PropertyModule" : "propertyModule"
    "PosGroupModifiers" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosGroupModifiers" }o--|| "PropertyModule" : "propertyModule"
    "PosModifierMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosModifierMaster" }o--|| "PosGroupModifiers" : "groupRecord"
    "PosModifierMaster" }o--|| "PropertyModule" : "propertyModule"
    "PosLinkItemsGroups" |o--|| "ModuleKey" : "enum:moduleKey"
    "PosLinkItemsGroups" }o--|| "PosSetupOutlets" : "outletRecord"
    "PosLinkItemsGroups" }o--|| "PosGroupModifiers" : "groupRecord"
    "PosLinkItemsGroups" }o--|| "PropertyModule" : "propertyModule"
    "AcrCompanyTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "AcrCompanyTypes" }o--|| "PropertyModule" : "propertyModule"
    "AcrAgingDetails" |o--|| "ModuleKey" : "enum:moduleKey"
    "AcrAgingDetails" }o--|| "PropertyModule" : "propertyModule"
    "AcrCollectionExecutives" |o--|| "ModuleKey" : "enum:moduleKey"
    "AcrCollectionExecutives" }o--|| "PropertyModule" : "propertyModule"
    "AcrCompanyProfiles" |o--|| "ModuleKey" : "enum:moduleKey"
    "AcrCompanyProfiles" }o--|| "PropertyModule" : "propertyModule"
    "AcrOpeningBalances" |o--|| "ModuleKey" : "enum:moduleKey"
    "AcrOpeningBalances" }o--|| "PropertyModule" : "propertyModule"
    "HkHouseKeepingStaff" |o--|| "ModuleKey" : "enum:moduleKey"
    "HkHouseKeepingStaff" }o--|| "PropertyModule" : "propertyModule"
    "HkLaundryServiceTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "HkLaundryServiceTypes" }o--|| "PropertyModule" : "propertyModule"
    "HkLaundryRateTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "HkLaundryRateTypes" }o--|| "PropertyModule" : "propertyModule"
    "HkLaundryItemMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "HkLaundryItemMaster" }o--|| "PropertyModule" : "propertyModule"
    "HkLaundryRateMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "HkLaundryRateMaster" }o--|| "HkLaundryItemMaster" : "item"
    "HkLaundryRateMaster" }o--|| "HkLaundryServiceTypes" : "service"
    "HkLaundryRateMaster" }o--|| "HkLaundryRateTypes" : "rateTypeInfo"
    "HkLaundryRateMaster" }o--|| "PropertyModule" : "propertyModule"
    "BqtBanquetBlockReasons" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtBanquetBlockReasons" }o--|| "PropertyModule" : "propertyModule"
    "BqtFloor" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFloor" }o--|| "PropertyModule" : "propertyModule"
    "BqtItemType" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtItemType" }o--|| "PropertyModule" : "propertyModule"
    "BqtPosMenuGroups" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtPosMenuGroups" }o--|| "PropertyModule" : "propertyModule"
    "BqtReservationStatus" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtReservationStatus" }o--|| "PropertyModule" : "propertyModule"
    "BqtBanquetMenuGroups" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtBanquetMenuGroups" }o--|| "PropertyModule" : "propertyModule"
    "BqtCategory" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtCategory" }o--|| "PropertyModule" : "propertyModule"
    "BqtSubCategory" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtSubCategory" }o--|| "BqtCategory" : "categoryRelation"
    "BqtSubCategory" }o--|| "PropertyModule" : "propertyModule"
    "BqtEquipmentMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtEquipmentMaster" }o--|| "BqtSubCategory" : "subCategory"
    "BqtEquipmentMaster" }o--|| "PropertyModule" : "propertyModule"
    "BqtAssociatedRoom" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtAssociatedRoom" }o--|| "PropertyModule" : "propertyModule"
    "BqtFunctionRoomFeatures" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFunctionRoomFeatures" }o--|| "PropertyModule" : "propertyModule"
    "BqtFunctionRoomSetupStyle" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFunctionRoomSetupStyle" }o--|| "PropertyModule" : "propertyModule"
    "BqtCancellationPolicy" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtCancellationPolicy" }o--|| "PropertyModule" : "propertyModule"
    "BqtFunctionRoom1" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFunctionRoom1" }o--|| "PropertyModule" : "propertyModule"
    "BqtFunctionRoom2" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFunctionRoom2" }o--|| "PropertyModule" : "propertyModule"
    "BqtFunctionRoom3" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFunctionRoom3" }o--|| "PropertyModule" : "propertyModule"
    "BqtFunctionRoom4" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtFunctionRoom4" }o--|| "PropertyModule" : "propertyModule"
    "BqtEventTypes" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtEventTypes" }o--|| "PropertyModule" : "propertyModule"
    "BqtBanquetMenuMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtBanquetMenuMaster" }o--|| "PropertyModule" : "propertyModule"
    "BqtItemClassification" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtItemClassification" }o--|| "PropertyModule" : "propertyModule"
    "BqtServiceManagers" |o--|| "ModuleKey" : "enum:moduleKey"
    "BqtServiceManagers" }o--|| "PropertyModule" : "propertyModule"
    "MmStoresCreation" |o--|| "ModuleKey" : "enum:moduleKey"
    "MmStoresCreation" }o--|| "PropertyModule" : "propertyModule"
    "MmItemGroups" |o--|| "ModuleKey" : "enum:moduleKey"
    "MmItemGroups" }o--|| "PropertyModule" : "propertyModule"
    "MmItemLocations" |o--|| "ModuleKey" : "enum:moduleKey"
    "MmItemLocations" }o--|| "PropertyModule" : "propertyModule"
    "MmInventoryMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "MmInventoryMaster" }o--|| "PropertyModule" : "propertyModule"
    "MmTermsOfPayment" |o--|| "ModuleKey" : "enum:moduleKey"
    "MmTermsOfPayment" }o--|| "PropertyModule" : "propertyModule"
    "MmVendorMaster" |o--|| "ModuleKey" : "enum:moduleKey"
    "MmVendorMaster" }o--|| "PropertyModule" : "propertyModule"
    "GsPropertyDetails" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsPropertyDetails" }o--|| "PropertyModule" : "propertyModule"
    "GsAutoEmailCredentials" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsAutoEmailCredentials" }o--|| "PropertyModule" : "propertyModule"
    "GsDepartments" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsDepartments" }o--|| "PropertyModule" : "propertyModule"
    "GsCostCenters" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsCostCenters" }o--|| "PropertyModule" : "propertyModule"
    "GsDesignations" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsDesignations" }o--|| "PropertyModule" : "propertyModule"
    "GsUnitOfMeasurement" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsUnitOfMeasurement" }o--|| "PropertyModule" : "propertyModule"
    "GsReasonCodes" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsReasonCodes" }o--|| "PropertyModule" : "propertyModule"
    "GsCurrencies" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsCurrencies" }o--|| "PropertyModule" : "propertyModule"
    "GsExchangeRates" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsExchangeRates" }o--|| "GsCurrencies" : "currency"
    "GsExchangeRates" }o--|| "PropertyModule" : "propertyModule"
    "GsTaxCodes" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsTaxCodes" }o--|| "PropertyModule" : "propertyModule"
    "GsTaxStructures" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsTaxStructures" }o--|| "PropertyModule" : "propertyModule"
    "GsSetupCreditCards" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsSetupCreditCards" }o--|| "PropertyModule" : "propertyModule"
    "GsReligions" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsReligions" }o--|| "PropertyModule" : "propertyModule"
    "GsOccupations" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsOccupations" }o--|| "PropertyModule" : "propertyModule"
    "GsUpiMode" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsUpiMode" }o--|| "PropertyModule" : "propertyModule"
    "GsUserCreation1" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsUserCreation1" }o--|| "GsDesignations" : "designationRecord"
    "GsUserCreation1" }o--|| "PropertyModule" : "propertyModule"
    "GsUserCreation2" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsUserCreation2" |o--|| "GsUserCreation1" : "userCreation1"
    "GsUserCreation2" }o--|| "PropertyModule" : "propertyModule"
    "GsTaxStructuresTax" |o--|| "ModuleKey" : "enum:moduleKey"
    "GsTaxStructuresTax" }o--|| "GsTaxStructures" : "taxStructure"
    "GsTaxStructuresTax" }o--|| "GsTaxCodes" : "taxCodeRecord"
    "GsTaxStructuresTax" }o--|| "PropertyModule" : "propertyModule"
```
