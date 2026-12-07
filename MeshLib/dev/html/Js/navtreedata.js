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
"__all_8d_8mts.html#a1f12cb35fee291c54b6694e6145549a0",
"__all_8d_8mts.html#a2e9d7335d413c44a696eec45ee3abec0",
"__all_8d_8mts.html#a403828adb1a9fe530a13fb1ca7d1b70c",
"__all_8d_8mts.html#a5248b08e02bf0b3180455116d9530c4a",
"__all_8d_8mts.html#a67bfd133d3e5a09585ef7ae4c981ad34",
"__all_8d_8mts.html#a7b0bb3b1936ebcb344caf73d5fb43c03a2b47f7eab9de896f6054c1186f32f179",
"__all_8d_8mts.html#a8d406955544d947ef48f4b3fb1bf22efa0e21a695eb09681881cc31bb221fb174",
"__all_8d_8mts.html#a9e9a138d0c02d1ec4e9d2b8a74c90a62",
"__all_8d_8mts.html#ab0f27a69f0b8e996a72bc43cc628e17eabdfebf53ef4bb49e3de0382f526e8d52",
"__all_8d_8mts.html#ac77bdafb2165fd1edcd30820ecd3ee58",
"__all_8d_8mts.html#ada596398447b4e2c71ce48bf3970729c",
"__all_8d_8mts.html#aec6d596ad992ac3093762fc93f6864cfacf0772d2de2271c6cfd7d543b68a5ca6",
"__all_8d_8mts.html#afc73e3bceb029145ecc6a8bb7e728d89",
"classAABBTreePolyline3.html#a100607ae7dc5c6c74b22c3e425480a93",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a922535d2d898a2f3b428f49ac8422081",
"classAlphaShapeStats.html#a7f37af9505ec2ec76474b34c8df31a22",
"classBSplineSurface.html#a83f6a4238c04c6299dcb85307e7d7415",
"classBitSet.html#a98758317f8ef540e6ab190310df5baff",
"classBox1i64.html#aaf859415fa88963390a900d9a45c1426",
"classBox3i.html#af124fb3f748e05800ef856a8ac613cfe",
"classBuffer__MR__NodeId__MR__NodeId.html#a5ad796382ec435446b26f08b38b633ba",
"classCNCMachineSettings.html#ad2ecb2e1aa19b8d9051e55a9e913616b",
"classChangePointPointSelectionAction.html#aa68604d76d9ca189f562a2afe475c15a",
"classCloseToMeshVolumeParams.html#abf0c89d3dc8f8a0b4cb8dd14d7830ddf",
"classConeObject.html#a9ad9e3755f4d56bc52903da984e866b4",
"classCutMeshResult.html#a7c5f9f8fbd39a93fee329180a5f30180",
"classDecimateSettings.html#acf14619c01638fdbd56fa2e3355b51c1",
"classDistanceMap.html#affc60507e6e62b43905c4b8ecea373a3",
"classEdgeBMap.html#a6f841cd681e48a6b2740e632e2799e0a",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#adfa809056f46c0dfbfc91a767f202a8d",
"classEmbeddedStructureParameters.html#a59f8fe2a1c7300bfeb5822f6ec93b672",
"classFaceDistancesSettings.html#a21cd56cc855f5c00d21c287cedd34f56",
"classFastWindingNumber.html#a62bbcef25ea0fb6adf1b01ac7d6ee356",
"classFeatures_1_1MeasureResult__BasicPart.html#a9b8178bcd3f999658da2c495c8d99c77",
"classFillHoleNicelySettings.html#ab6d11e7923b2f4914ab2789bd37269b5",
"classFixUndercuts_1_1ImproveDirectionParameters.html",
"classGraphEdgeBitSet.html#a34e919703e792038a57f40da38ff87a0",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a58fc0e3fb5902472b75585d976aa899d",
"classImage.html#a99a21bb6e9d384593c173a0fae149ab9",
"classLine2d.html#ac0517a3b050361964ae05d311ca26780",
"classLineSegm3d.html#aa328460827eecfcbe17538ef66ad20a3",
"classMatrix2b.html#aa8a34b6bd47ac9603652a7369df6d011",
"classMatrix4d.html#a24a932dde9750a7391c7fb8ed9a283e0",
"classMergeVolumePartSettings.html#a638c94f8ee88fb9b8527c9da102e8a8f",
"classMeshBuilder_1_1Triangle.html#aa5d28c472112f48ebbb790b0588b0995",
"classMeshLoad_1_1NamedMesh.html#a045691ed4d4e23a80a81f361af65f32e",
"classMeshOrPoints__ProjectionResult.html#a3942d663f23794e88d85ddd367ae4133",
"classMeshTopology.html#a0e0489bee559b6325253b05529edd914",
"classMinMaxArg__float__MR__VertId.html#afdd27cc92c29de30d11d23fb9149b8b4",
"classNesting_1_1Nesting3mfParams.html#a66e158aaf97997a355e678204aec613e",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#aaef783889e4c50dd61be6e5766be2143",
"classNodeId.html#a7ad9e0403bede9fae23b671056863700",
"classObject.html#a2ad5581eadf908a9cb52b1bcc82297a6",
"classObjectDistanceMap.html#acc9c22f4c02c3922f7ac7e9025637314",
"classObjectLabel.html#a60932bab4bb23c95687ddaededf704be",
"classObjectLinesHolder.html#a45ea4cef625375de901f223dadc4fdf3",
"classObjectMesh.html#ad236550b5a7b1408123dd4445fa9bd44",
"classObjectPoints.html#a02f2c8aacb30c09ec02b33b0e3feaa2f",
"classObjectPointsHolder.html#ad535f0275818d76cdda3be61c40f2eb6",
"classObjectVoxels.html#adc5c2b60fed4d34556f2422cbb14ef8d",
"classPartialChangeMeshAction.html#a7fa6300e9263df52dca9b389d55d4d34",
"classPlaneObject.html#a0218d5464fff1179f506c579fc642256",
"classPointCloudPart.html#a9fe6683436bd5a0a629b7e32a908c41f",
"classPointObject.html#ad9eaa961037fb3f84c082c0f72865fbf",
"classPointsToDistanceVolumeParams.html#a326508bce0c706525fcc742ed827553d",
"classPolylineTopology.html#a17321c729d90f1607b1b4c09773283cd",
"classQuadraticForm2d.html",
"classRadiusMeasurementObject.html#afa7ad1679ae188096c98963aa4afe8e3",
"classResolveMeshDegenSettings.html#a953c1d1afecd4075e29f89a7be45ef9d",
"classSegmPointf.html#a6622951d8ceb671a151bf96b5ba2924b",
"classSignedDistanceToMeshResult.html#aec660ae93f5ff26ee4b660beda45b4b2",
"classSphereObject.html#a252caed2aec2434c4aebf6be401d3496",
"classSymMatrix2d.html#afd74a75905512cec72ece4037ef664f2",
"classSymMatrix4d.html#a8905af39b67345d27b61d2ea0046eab0",
"classTexturePerFace.html#a203aa5cac0e6f2fadf84b4a153a56c54",
"classTriTriDistanceParams__double.html",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#a26ab6ee5b42d16145cc95daf8cf93833",
"classUndirectedEdgeBitSet.html#a1fee155bf2be110a1de531898856ac41",
"classUndirectedEdgeSetBitIterator.html#a3b33af0c5d7b84043a63b0fdd41c85d7",
"classVector2i64.html#a794da626adfea299f72147b0a627896c",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a9747c03ee05a789d546a76ea76ad8284",
"classVector__MR__Box3f__MR__NodeId.html#a1f4f489242c4029e19a94a3142a32a64",
"classVector__MR__EdgeId__MR__VertId.html#a6958d769103aea836f6c925a0c5f9525",
"classVector__MR__GraphVertId__MR__GraphVertId.html#abb52ea2d5f4a35146c2a38e29329175a",
"classVector__MR__Line3d.html#a10f85d592c79f3469120cfd818654f64",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#ad44e721e1daaca9382bd467a54e24446",
"classVector__MR__OneMeshIntersection.html#a3535a83a4a74e9dedf3891d9d37634ee",
"classVector__MR__RegionId__MR__RegionId.html#a836195592f8ac127c570ad678628739d",
"classVector__MR__Vector2d__MR__VertId.html#aa6bfe9de1e50f1c44b6596d7555522fa",
"classVector__MR__Vector__MR__VarEdgeTri.html#aac7379b458e397e42ced087a48665663",
"classVector__MR__VertId__MR__Id__MR__SurfaceDistanceStartTag.html#a2d14e8669f8e131b34fec31e7a6182ac",
"classVector__char__MR__VertId.html#a69a544655a08fac138462b20183559b5",
"classVector__int__MR__FaceId.html#a7865c54d12fb6c5db51155400ef9bbd1",
"classVector__int__MR__VertId.html#a84a6549c7f3a96e513060222c949a9d9",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#ac042bdac0c0004a5ec60f43d8bf7c26c",
"classVert2RegionMap.html#ae0fd1cd3ef55d194bad91811a4a381a4",
"classVertCoords2.html#ae98926e11adaea1c188d2fd2e0d4c379",
"classViewportProperty__MR__Matrix3f.html#a3b0cb3d0637055b7d16fed7aa223af19",
"classVoxelBitSet.html#a16eb31626de598132668eb0e938d32f8",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html#af7ce6f80d2424cf80a08b6990f5e444a",
"classWeightedVertexd.html#ac3c48e541698af93459fe25cb9538c7e",
"classexpected__MR__LoadedObjectT__std__string.html#ab42cc5ebc4e3ee1305fd2c02eed23c4f",
"classexpected__MR__VdbVolume__std__string.html#ad94eef412f8435d5ef7370097e95edaa",
"classexpected__std__vector__MR__FaceBitSet__std__string.html#ae77a6fedd9d69730e3558e284dee3d2c",
"classphmap_1_1phmap__flat__hash__map__MR__GraphEdgeId__MR__GraphEdgeId__phmap__Hash__MR__GraphEd715dd0c07d1a3acb8ee7f038605d70bd.html#a0dc8dfa273115e8a23822675a2fa69be",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal60e0317097ba89aafc599cc625ee3a26.html#a2d92758c37a65dfec572dcd49f0f7968",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#ae1235258c407583ea01faf9f2eb11ee2",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_c667e4874bca93445a500a236563f614.html",
"classstd__array__MR__PreciseVertCoords2__4.html#a128b17537abaa653ed5657299381b394",
"classstd__function__MR__Vector2f__from__const__MR__Vector2i__ref.html#a9ff6d7d70b3b504459ebcc1ca264c759",
"classstd__function__float__from__MR__EdgeId.html#ab8288e844b27b3e94eba7a0766dac947",
"classstd__function__void__from__MR__VertId__const__MR__Vector3f__ref.html",
"classstd__optional__MR__ObjectComparableWithReference__ComparableProperty.html#abdc2e1411735bcca1dd3788acc17975e",
"classstd__optional__std__vector__MR__ObjVertId.html#abc12ccc81b8297296d1c34ed681200c9",
"classstd__pair__const__MR__RegionId__MR__RegionId.html#a7e2088cf090650206fff03f8449f8682",
"classstd__shared__ptr__MR__BasicUiRenderTask.html",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#ab1d2c37f96505e0182d90f392e86e592",
"classstd__shared__ptr__MR__ChangePolylineAction.html#a2177de86a52a9c80570826c7fdecdfbb",
"classstd__shared__ptr__MR__DistanceMap.html#acfc0201b869c46c539a4381b5312ed67",
"classstd__shared__ptr__MR__Object.html#aad5367a64b5079fa9d709a5f65031989",
"classstd__shared__ptr__MR__PartialChangeMeshPointsAction.html#a24fdc0cb4c9de1aebbd7e2f49f0e9b34",
"classstd__shared__ptr__const__MR__Mesh.html#a87a0f4ca6e0048093ee2ce3ddcc053d7",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#ae42b446201e4bccb68fa2ed029a982b2",
"classstd__vector__MR__AffineXf3f.html#a4e8db9a55eddd5e487b24407eae28a2d",
"classstd__vector__MR__Color.html#a3d1dbe296e5adbde7f7da1cd1e032400",
"classstd__vector__MR__EdgeSegment.html#a1ece7bc120753049344b9c68e76c1a6f",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a77d93bed21881d4979f342abb8fa9071",
"classstd__vector__MR__GraphVertId__MR__Allocator__MR__GraphVertId.html#a1672e7728af01bc04d88daa63c70db9c",
"classstd__vector__MR__Image.html#aad5327d31b628d529599f64867e9fda9",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#a9776e5182bc9a46e57070ee58e738102",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a52c3c224bac80781994c6fecea098529",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#ae6cbf603483040f613fcdc65fedf0cb1",
"classstd__vector__MR__SkyPatch.html#a9aa9fe264a8ea0776537da8052ebd647",
"classstd__vector__MR__UnorientedTriangle.html#a9f8cdfd8948a1d86f71177b16778bd36",
"classstd__vector__MR__Vector3f.html#af936d5e162e6921af4d9ec5bbf0aa494",
"classstd__vector__MR__VertId.html#afd87336c34af3fdcacc0af671b899a3d",
"classstd__vector__char__MR__Allocator__char.html#a2505950bd2732b5800c83a841bb51187",
"classstd__vector__int__MR__Allocator__int.html#aad944c71e33e6a29e8558360ea11921f",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#a0c82c55343afd87d4cee049c37b77933",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#af96ad94817f7d64d3568c653508b5749",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#aca9e6f185dbfdeb9a1f55f4d07efabb3",
"classstd__vector__std__vector__MR__Vector3f.html#abbe61e33859852290fc8b3384292b446",
"globals_func_n.html",
"index_8d_8mts.html#a1e228dd7b6e9b3bc5cbe293471daab55",
"index_8d_8mts.html#a410da67f540ce23fdc0136ade61740d5",
"index_8d_8mts.html#a62b0bceffd98e539019bae7a027f9e32",
"index_8d_8mts.html#a866014fbebd2e66ba8ccc8ace70525b7",
"index_8d_8mts.html#aa7e530e4f62a9a80a649e33d6e1670df",
"index_8d_8mts.html#acfdeffee6029f416685ebd4aae467d02",
"index_8d_8mts.html#af50958e1ab30b7a579e9df7c15888ada",
"namespaceLinesLoad.html#af44f8d64d69f2ebaf81c5f7b77df90e0",
"namespaceMeshSave.html#a7ba99954430d456a835ffec74723d116",
"namespaceVoxelsLoad.html#a82ff03f9486fae4100f140c7623c37fd"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';