/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f002c0a8490afb2f5dd692e7d9b922d",
"__all_8d_8mts.html#a2e8ff155af057c8af1a27e1bca08b08c",
"__all_8d_8mts.html#a403828adb1a9fe530a13fb1ca7d1b70c",
"__all_8d_8mts.html#a5248b08e02bf0b3180455116d9530c4a",
"__all_8d_8mts.html#a67bfd133d3e5a09585ef7ae4c981ad34",
"__all_8d_8mts.html#a7b0bb3b1936ebcb344caf73d5fb43c03",
"__all_8d_8mts.html#a8d406955544d947ef48f4b3fb1bf22ef",
"__all_8d_8mts.html#a9e92a156417bf2a07627674344170f2c",
"__all_8d_8mts.html#ab0f27a69f0b8e996a72bc43cc628e17ea9775c6773ea57967a93ca668564bf410",
"__all_8d_8mts.html#ac75da4117a11f4d022a6a9955549f1d3a9fe758277273fd791dd9829f89b009a4",
"__all_8d_8mts.html#ada13076a62f0ac209275be1d6c6b9d77",
"__all_8d_8mts.html#aec6d596ad992ac3093762fc93f6864cf",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3cae17a428617bebdb9f107c5369b8c90b7",
"classAABBTreePolyline3.html#a00ef69364bea22ddf1187aa70eacc58c",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a8fcc2554c4e76fc3b0fc606e4094e421",
"classAlphaShapeStats.html#a749856aabbfe118e933d7692e93dc799",
"classBSplineSurface.html#a51c4ea48cbb4dbac910f4c353566b14e",
"classBitSet.html#a907774a331476025d7e24991dd8acc6a",
"classBox1i64.html#a9b4aa5c718964f0e7d35b78d7dd334cd",
"classBox3i.html#ae0b387136c03392935571d2e3267591f",
"classBuffer__MR__NodeId__MR__NodeId.html#a4fad68afe8e34f48a0c1b6fe8b48f7bc",
"classCNCMachineSettings.html#abcab80cc2b35a761fcaed4f9041106b2",
"classChangePointPointSelectionAction.html#a90948d6d252de1c31888e41651f06342",
"classCloseToMeshVolumeParams.html#a337847ca492bbc384c6ad3056ba37f89",
"classConeObject.html#a96b6b9b7ee2c07c597653dd1679ea2bb",
"classCutMeshResult.html#a3ac0ec6e45e94614a9839006ec5c7393",
"classDecimateSettings.html#ab9624fa8f6934304352dd1ff3911ed70",
"classDistanceMap.html#afb8bbe306f221ec88e08a59099f6a8dc",
"classEdgeBMap.html#a2b91b045ef344097afe68d4905181ec6",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#abc72774d4c8602d21d45e0011c50f4f1",
"classEmbeddedStructureParameters.html#a56f0f87631d63f30c52423de377ba8dc",
"classFaceDistancesSettings.html#a056ce0d000a4515168befb406ad0bff8",
"classFastWindingNumber.html#a25cdfbed00524d07e8971a2e2d63d756",
"classFeatures_1_1MeasureResult__BasicPart.html#a8bcfce4ab0d47d8042a6a20a450db399",
"classFillHoleNicelySettings.html#a8e61fc0f646687f61e11409adbab3f17",
"classFixUndercuts_1_1FixParams.html#ae51434be87328fc970e79b1105cbfc69",
"classGraphEdgeBitSet.html#a2aab779d3782db9f55a4cf2794180c42",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a539b97c329c5d35f3a7a20320c05d1ee",
"classImage.html#a8ad8e00aa8cf645af1b041dd4ef53359",
"classLine2d.html#aa150f5b59ccba89d8f9446dd6c506668",
"classLineSegm3d.html#a63544d6cea67b6bf193dcb69a3410aba",
"classMatrix2b.html#a7b88405e01f1b61ade9d74e3b482af0b",
"classMatrix4d.html#a17631ddcc554d96c38b0fe330aacb2d1",
"classMergeVolumePartSettings.html#a34f331aa7f3f9ba2d833609b28dcb5fc",
"classMeshBuilder_1_1Triangle.html#a7aebb75d0ef326bdfc9865cdd35bdcbd",
"classMeshLoad_1_1NamedMesh.html",
"classMeshOrPoints__ProjectionResult.html",
"classMeshTopology.html#a0b599fc56832afbafa3dc61fee91b797",
"classMinMaxArg__float__MR__VertId.html#af07e4e3e13f474b217288bc54ed821f3",
"classNesting_1_1Nesting3mfParams.html#a35b251c98f48367f0da7d5b309125e33",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a784a7d1083810efbfed4518d14802f3f",
"classNodeId.html#a54eeb809374f1765fbb2f0454fef3a9d",
"classObject.html#a1fcd56bc29e752edc700cb150a78821d",
"classObjectDistanceMap.html#ac984a0edcafcbcab908bcc3fda8a25a2",
"classObjectLabel.html#a5e33c590fcacb9f0d8f6d0dcce843af0",
"classObjectLinesHolder.html#a41823fdb7f6d8416fb2d646f19304a69",
"classObjectMesh.html#ad1ac557d802fa9eb2332d604d532372e",
"classObjectPoints.html",
"classObjectPointsHolder.html#ace45d42d1eefda97b2bfd1da137fc2cc",
"classObjectVoxels.html#adbc665a3de8665b6a8d37c53b945b210",
"classPartialChangeMeshAction.html",
"classPlaneAccumulator.html#ae11f7c84aa11eaf23eac99ab6988d1f0",
"classPointCloudPart.html#a7e1e331d4b16ddd89cbf2b29a0a28391",
"classPointObject.html#ad6771ef06beeaff60dbf88e2d25e916f",
"classPointsToDistanceVolumeParams.html#a0910b52e30338e640af974d3f28e4126",
"classPolylineTopology.html#a060b0dadae4c70b7aef52c27cfc73674",
"classPreciseVertCoords2.html#a7c621ae5c688ab0458edbbb8a2074545",
"classRadiusMeasurementObject.html#aec50e8caa6512b9247f01e95533082f1",
"classResolveMeshDegenSettings.html",
"classSegmPointd.html#af91142d7f44d687284d27987ab9d28d4",
"classSignedDistanceToMeshResult.html#a3c6a7a08ac3b8670e799c98fa59a4d2b",
"classSphereObject.html#a193eedd26068261cb00c9281143a17a4",
"classSymMatrix2d.html#a7d2748187a8cd0286c7bdfa77c2578f0",
"classSymMatrix4d.html#a217d44288b937fa57e450a42d336035a",
"classTextureId.html#af06513c8a5c4696a7f86eb56a6c20bf6",
"classTriPointf.html#a62cf3b52b59f802cb73a1326642ade8e",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html",
"classUndirectedEdgeBMap.html#afd03b81eb495daa69e8a96ab850db5bc",
"classUndirectedEdgeScalars.html#aea17ada8c8856b85487b453289adf87d",
"classVector2i.html#ac0ceb4ccaf603bf5bbe9765ed1caa91e",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a5c2aedaf0e15ac141db22ec4c5963a0c",
"classVector__MR__BallPivotCandidate.html#af965003a54b0fad18dedab32d776e724",
"classVector__MR__EdgeId__MR__VertId.html#a2c8c4fb9cc7d5682bf1b1c5b26405acf",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a84e4bab67cd55bb312ac6a951fa19eea",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#ae0b4eb2bf5ef29e9ca8a34b097885459",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#a9a5b9d135829337e68c290648a948273",
"classVector__MR__OneMeshContour.html#ae089843ecb1ec73e1c329097255f3e24",
"classVector__MR__RegionId__MR__RegionId.html#a548a7be9a4d22bf04c822234eeb63b81",
"classVector__MR__Vector2d__MR__VertId.html#a71e1ac1c9363591d50fed46f8d659509",
"classVector__MR__Vector__MR__VarEdgeTri.html#a81b095a48ac636c74297e38a6d5cc1e3",
"classVector__MR__VertId__MR__EdgeId.html#af86809ccee5fbbde46feb223323c2d96",
"classVector__char__MR__VertId.html#a33d4d71f6d8d05a5c77ddcfa66860b7c",
"classVector__int__MR__FaceId.html#a5ed8ac819795a1d0dcc36e45749e3d5e",
"classVector__int__MR__VertId.html#a4cec370b13e61510213c17f84134b649",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a9554ed843222ac5092b9f09dcf881236",
"classVert2RegionMap.html#aacb84b9a70748935f251dd65f908c443",
"classVertCoords2.html#abb241c0e6fd05b001bcafcda5c9a8280",
"classViewportProperty__MR__Color.html#aeddd060114d8f844cd0731e244dfe9a3",
"classVolumeToMeshByPartsSettings.html#aa5563836dc6dc51557d4a4403ffd84d7",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html#a35471f90546ac93905162f6c11c84e76",
"classWeightedVertex.html#ab90836e738c14756133b48edbc9af05e",
"classexpected__MR__LoadedObjectT__MR__ObjectMesh__std__string.html#a6709b0d357061a0668b8231b18bcc024",
"classexpected__MR__UnionFind__MR__VertId__std__string.html#abd11fc81379ba367edfe7b06cff1eb60",
"classexpected__std__vector__MR__EdgePoint__std__string.html#abeefcdbf5ee6365eeda71c9b6c030969",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eqcd1762e4f4fc85da55270bd5198458b8.html#aaf2b9bbb62d8558fff008f140fa85d5d",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal0606eab110832bdff11810799cbc95d1.html#aea575529e1879939c26f12eebcfb2e46",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a82ca537f3f7774bbc01ec7c34caaa07a",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_2298a25ed13a386a646c88a970305c3d.html#aa0e3e5b17bf766057cf22dbe9f6bd94f",
"classstd__array__MR__PreciseVertCoords2__3.html#a348ab7cfe3a8c1b7173d17b089fe9ea1",
"classstd__function__MR__Processing__from__const__MR__PointsProjectionResult__ref__const__MR__Vector3f__ref__MR__Ball3f__ref.html#a358c1aec2efeaeb77af26a0dd2637fa6",
"classstd__function__expected__void__std__string__from__const__std__string__ref__std__vector__char__rvalue__ref.html#a84f47e9cb45681471f8d285cf3df7bea",
"classstd__function__void__from__MR__VertId.html#aeeca09f3cb561c1671a7bccba587f806",
"classstd__optional__MR__ObjectComparableWithReference__ComparableProperty.html#abc27336dc05c4d8330f9d2cdf153853e",
"classstd__optional__std__vector__MR__ObjVertId.html#ab1646dc98c485bffc4569d269236ea9a",
"classstd__pair__const__MR__RegionId__MR__RegionId.html#a73b59f735db713dccf5339e23f865526",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#aeb9f43d7867ea020ee24c526c405eda6",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#aa14f95504421de3bf7b3ac29d3562380",
"classstd__shared__ptr__MR__ChangePolylineAction.html#a1e0eec74e09501a179b8fd675c73f9e4",
"classstd__shared__ptr__MR__DistanceMap.html#ac8e26c3c617ce13334d569e3eb3ad5ea",
"classstd__shared__ptr__MR__Object.html#a900619136aacae12769ef9947b5f740e",
"classstd__shared__ptr__MR__PartialChangeMeshPointsAction.html#a0c5354a656664c742c023215aadad571",
"classstd__shared__ptr__const__MR__Mesh.html#a86aabda4655e646dfcbc20a181f5964b",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#ad531f1d06a73e8f05ee8fe881b5fd36a",
"classstd__vector__MR__AffineXf3f.html#a4df8c9eb32375abc6daf71dcfef8600d",
"classstd__vector__MR__Color.html#a3a75410cf94b4d7241328bc3451c89bb",
"classstd__vector__MR__EdgeSegment.html#a0a72cf169b5930ee10c48fdceca42d60",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a6c95ad92d415187f19bd5ee04cb37144",
"classstd__vector__MR__GraphVertId__MR__Allocator__MR__GraphVertId.html#a12dcca2d2e7a4e7be83bf396b5587fee",
"classstd__vector__MR__Image.html#aaa8a22180979f2c3172643409da81d66",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#a8911b82355b6199ce8c457eaa969a29e",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a43a0202a06f37f50b860a5bedd9e0645",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#ae378cddd2f44d4500e43337165c299f8",
"classstd__vector__MR__SkyPatch.html#a807941e4eca4d84258d73c5acfc445d5",
"classstd__vector__MR__UnorientedTriangle.html#a99a5691885896a559358ebc59f83f6a4",
"classstd__vector__MR__Vector3f.html#af556be8ed4270b8be62801ea92a19a50",
"classstd__vector__MR__VertId.html#afd704691cdcc7fdf5ee115856fcdd3c8",
"classstd__vector__char__MR__Allocator__char.html#a1d8ae4aa3d56d7c0e3011832d087ead2",
"classstd__vector__int__MR__Allocator__int.html#aa5ed3af612d6652031cb50a9a9a68b52",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#a08ccf9b8210bfa6cf7c8846d43cfbefb",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#adcc6740f187353cb822b5d7a5b64d4c3",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#ac0aa65f1d30786b7e5bccdec1fcaf4a2",
"classstd__vector__std__vector__MR__Vector3f.html#aba5aa34b88f7f4bd490e48101dbf9534",
"globals_func_m.html",
"index_8d_8mts.html#a1e0250899498fc150108ad38a566d279",
"index_8d_8mts.html#a40da97e95c9a8a3535f536498d81212a",
"index_8d_8mts.html#a62972fda15b8acf035cc0e7168355cce",
"index_8d_8mts.html#a864ca172fb282d8d26983ae962769b51",
"index_8d_8mts.html#aa7da371b9934bdab1efdcebf462db1fb",
"index_8d_8mts.html#acfb4f4a84b7ce19996e5f1c3552e8943",
"index_8d_8mts.html#af4c9c0e7118631e3382747eaa44bb315",
"namespaceLinesLoad.html#ac591f667f784cfc78560bb560057b3c5",
"namespaceMeshSave.html#a6e72c7262588988830a2c93e065ecc5e",
"namespaceVoxelsLoad.html#a6c5fb69faa7c1964d08b67084bc3cc30"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';